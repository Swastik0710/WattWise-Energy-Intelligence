
import os
from pathlib import Path
from functools import lru_cache

import joblib
import numpy as np
import pandas as pd

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# =========================================
# PATHS
# =========================================

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "random_forest_model.pkl"
FEATURE_PATH = BASE_DIR / "models" / "model_features.pkl"
DATASET_PATH = BASE_DIR / "dataset" / "household_power_consumption.txt"


# =========================================
# FASTAPI CONFIGURATION
# =========================================

app = FastAPI(
    title="WattWise API",
    description="Household Electricity Consumption Prediction API",
    version="1.0.0"
)

FRONTEND_URL = os.getenv("FRONTEND_URL", "").rstrip("/")

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

if FRONTEND_URL:
    allowed_origins.append(FRONTEND_URL)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# =========================================
# LOAD MODEL
# =========================================

@lru_cache(maxsize=1)
def load_model():
    if not MODEL_PATH.exists() or not FEATURE_PATH.exists():
        raise FileNotFoundError("Model files not found.")

    model = joblib.load(MODEL_PATH)
    features = joblib.load(FEATURE_PATH)

    return model, list(features)


# =========================================
# LOAD AND PREPARE DATASET
# =========================================

@lru_cache(maxsize=1)
def load_energy_data():

    if not DATASET_PATH.exists():
        raise FileNotFoundError("Electricity dataset not found.")

    df = pd.read_csv(
        DATASET_PATH,
        sep=";",
        na_values=["?"],
        low_memory=False
    )

    df["Global_active_power"] = pd.to_numeric(
        df["Global_active_power"],
        errors="coerce"
    )

    df["datetime"] = pd.to_datetime(
        df["Date"] + " " + df["Time"],
        format="%d/%m/%Y %H:%M:%S",
        errors="coerce"
    )

    df = df.dropna(subset=["datetime"])

    minute_data = (
        df[["datetime", "Global_active_power"]]
        .set_index("datetime")
        .sort_index()
    )

    hourly_power = minute_data["Global_active_power"].resample("h").mean()
    hourly_count = minute_data["Global_active_power"].resample("h").count()

    hourly_power = hourly_power.where(hourly_count >= 45)

    hourly_df = pd.DataFrame({
        "energy_kwh": hourly_power
    })

    hourly_df["hour"] = hourly_df.index.hour
    hourly_df["day_of_week"] = hourly_df.index.dayofweek
    hourly_df["month"] = hourly_df.index.month

    hourly_df["is_weekend"] = (
        hourly_df["day_of_week"] >= 5
    ).astype(int)

    hourly_df["previous_hour"] = hourly_df["energy_kwh"].shift(1)
    hourly_df["previous_day"] = hourly_df["energy_kwh"].shift(24)

    hourly_df["rolling_mean_24"] = (
        hourly_df["energy_kwh"]
        .shift(1)
        .rolling(window=24)
        .mean()
    )

    hourly_df["hour_sin"] = np.sin(
        2 * np.pi * hourly_df["hour"] / 24
    )

    hourly_df["hour_cos"] = np.cos(
        2 * np.pi * hourly_df["hour"] / 24
    )

    hourly_df["day_sin"] = np.sin(
        2 * np.pi * hourly_df["day_of_week"] / 7
    )

    hourly_df["day_cos"] = np.cos(
        2 * np.pi * hourly_df["day_of_week"] / 7
    )

    hourly_df["month_sin"] = np.sin(
        2 * np.pi * hourly_df["month"] / 12
    )

    hourly_df["month_cos"] = np.cos(
        2 * np.pi * hourly_df["month"] / 12
    )

    ml_df = hourly_df.dropna().copy()

    return hourly_df, ml_df


# =========================================
# PREDICTION INPUT
# =========================================

class PredictionInput(BaseModel):
    previous_hour: float = Field(ge=0)
    previous_day: float = Field(ge=0)
    rolling_mean_24: float = Field(ge=0)
    hour: int = Field(ge=0, le=23)
    day: int = Field(ge=0, le=6)
    month: int = Field(ge=1, le=12)


# =========================================
# HEALTH CHECK
# =========================================

@app.get("/api/health")
def health_check():
    try:
        model, features = load_model()

        return {
            "status": "online",
            "model": type(model).__name__,
            "features": len(features)
        }

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))


# =========================================
# DASHBOARD DATA
# =========================================

@app.get("/api/dashboard")
def dashboard_data():
    try:
        model, features = load_model()
        hourly_df, ml_df = load_energy_data()

        valid_data = hourly_df["energy_kwh"].dropna()

        return {
            "model_status": "Online",
            "model_name": type(model).__name__,
            "training_records": len(ml_df),
            "hourly_records": len(hourly_df),
            "valid_hourly_records": len(valid_data),
            "total_consumption": round(float(valid_data.sum()), 3),
            "average_consumption": round(float(valid_data.mean()), 3),
            "consumption_chart": [
                {
                    "day": str(date),
                    "consumption": round(float(value), 3)
                }
                for date, value in (
                    valid_data.resample("D").sum().dropna().tail(7).items()
                )
            ]
        }

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))


# =========================================
# ENERGY PREDICTION
# =========================================

@app.post("/api/predict")
def predict_energy(inputs: PredictionInput):
    try:
        model, model_features = load_model()

        hour = inputs.hour
        day = inputs.day
        month = inputs.month

        data = pd.DataFrame([{
            "is_weekend": int(day >= 5),
            "previous_hour": inputs.previous_hour,
            "previous_day": inputs.previous_day,
            "rolling_mean_24": inputs.rolling_mean_24,
            "hour_sin": np.sin(2 * np.pi * hour / 24),
            "hour_cos": np.cos(2 * np.pi * hour / 24),
            "day_sin": np.sin(2 * np.pi * day / 7),
            "day_cos": np.cos(2 * np.pi * day / 7),
            "month_sin": np.sin(2 * np.pi * month / 12),
            "month_cos": np.cos(2 * np.pi * month / 12)
        }])

        data = data[model_features]

        prediction = float(model.predict(data)[0])

        difference = prediction - inputs.previous_hour

        if difference > 0.1:
            trend = "increase"
        elif difference < -0.1:
            trend = "decrease"
        else:
            trend = "similar"

        return {
            "predicted_consumption": round(prediction, 4),
            "previous_hour": inputs.previous_hour,
            "difference": round(difference, 4),
            "trend": trend,
            "unit": "kWh"
        }

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))

# =========================================
# COMPLETE ANALYTICS DATA
# =========================================

@app.get("/api/analytics")
def analytics_data():
    try:
        model, model_features = load_model()
        hourly_df, ml_df = load_energy_data()

        # Chronological test set
        X_all = ml_df[model_features]
        y_all = ml_df["energy_kwh"]

        split_index = int(len(ml_df) * 0.8)

        X_test = X_all.iloc[split_index:]
        y_test = y_all.iloc[split_index:]

        y_pred = model.predict(X_test)

        residuals = y_test.values - y_pred

        # 1. Hourly consumption trend
        trend = hourly_df["energy_kwh"].dropna()

        # Display at most 1500 points
        step = max(1, len(trend) // 1500)

        trend_chart = trend.iloc[::step]

        if len(trend_chart) and trend_chart.index[-1] != trend.index[-1]:
            trend_chart = pd.concat([trend_chart, trend.iloc[[-1]]])

        hourly_trend = [
            {
                "date": str(date),
                "consumption": round(float(value), 3)
            }
            for date, value in trend_chart.items()
        ]


        # 2. Consumption distribution
        counts, edges = np.histogram(trend.values, bins=50)

        consumption_distribution = [
            {
                "bin": round(float((edges[i] + edges[i + 1]) / 2), 3),
                "count": int(counts[i])
            }
            for i in range(len(counts))
        ]

        # 3. Average consumption by hour
        hourly_profile = [
            {
                "hour": int(hour),
                "consumption": round(float(value), 3)
            }
            for hour, value in (
                hourly_df.groupby("hour")["energy_kwh"].mean().items()
            )
        ]

        # 4. Average consumption by day
        day_names = [
            "Monday", "Tuesday", "Wednesday",
            "Thursday", "Friday", "Saturday", "Sunday"
        ]

        daily_profile = [
            {
                "day": day_names[int(day)],
                "consumption": round(float(value), 3)
            }
            for day, value in (
                hourly_df.groupby("day_of_week")["energy_kwh"].mean().items()
            )
        ]

        # 5. Monthly consumption pattern
        month_names = [
            "January", "February", "March", "April",
            "May", "June", "July", "August",
            "September", "October", "November", "December"
        ]

        monthly_profile = [
            {
                "month": month_names[int(month) - 1],
                "consumption": round(float(value), 3)
            }
            for month, value in (
                hourly_df.groupby("month")["energy_kwh"].mean().items()
            )
        ]

        # 6. Actual vs predicted (first 300 test records)
        comparison_count = min(300, len(y_test))

        actual_predicted = [
            {
                "date": str(date),
                "actual": round(float(actual), 3),
                "predicted": round(float(predicted), 3)
            }
            for date, actual, predicted in zip(
                y_test.index[:comparison_count],
                y_test.iloc[:comparison_count].values,
                y_pred[:comparison_count]
            )
        ]

      
        # 7. Prediction accuracy scatter plot

        scatter_step = max(1, len(y_test) // 2000)

        prediction_scatter = [
            {
                "actual": round(float(actual), 3),
                "predicted": round(float(predicted), 3)
            }
            for actual, predicted in zip(
                y_test.values[::scatter_step],
                y_pred[::scatter_step]
            )
        ]


        # 8. Prediction error distribution
        error_counts, error_edges = np.histogram(
            residuals, bins=50
        )

        residual_distribution = [
            {
                "bin": round(
                    float((error_edges[i] + error_edges[i + 1]) / 2), 3
                ),
                "count": int(error_counts[i])
            }
            for i in range(len(error_counts))
        ]

        # 9. Feature importance
        importance_df = pd.DataFrame({
            "feature": model_features,
            "importance": model.feature_importances_
        }).sort_values("importance", ascending=True)

        feature_importance = [
            {
                "feature": row["feature"],
                "importance": round(float(row["importance"]), 5)
            }
            for _, row in importance_df.iterrows()
        ]

        # 10. Feature correlation heatmap
        correlation_columns = [
            "energy_kwh",
            "previous_hour",
            "previous_day",
            "rolling_mean_24",
            "hour",
            "day_of_week",
            "month"
        ]

        correlation = ml_df[correlation_columns].corr()

        return {
            "overview": {
                "hourly_records": int(len(hourly_df)),
                "valid_hourly_records": int(len(trend)),
                "average_consumption": round(float(trend.mean()), 3)
            },
            "hourly_trend": hourly_trend,
            "consumption_distribution": consumption_distribution,
            "hourly_profile": hourly_profile,
            "daily_profile": daily_profile,
            "monthly_profile": monthly_profile,
            "actual_predicted": actual_predicted,
            "prediction_scatter": prediction_scatter,
            "residual_distribution": residual_distribution,
            "feature_importance": feature_importance,
            "correlation": {
                "labels": correlation.columns.tolist(),
                "matrix": correlation.round(2).values.tolist()
            }
        }

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
