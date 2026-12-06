# ⚡ WattWise – Energy Intelligence

**Smarter Energy. Better Tomorrow.**

WattWise is a Machine Learning-powered electricity consumption forecasting and analytics platform designed to help users understand household energy usage, predict future consumption, and make smarter energy management decisions.

---

## 🌱 About the Project

WattWise combines Machine Learning, data analytics, and modern web technologies to provide an intelligent energy monitoring experience.

The platform uses a trained **Random Forest Regressor** to forecast electricity consumption based on historical usage patterns and time-related features.

It consists of a React-based frontend, a FastAPI backend, and a Machine Learning prediction pipeline.

## ✨ Features

- **Interactive Dashboard** – Monitor household electricity consumption.
- **Energy Prediction** – Forecast future electricity consumption using Machine Learning.
- **Analytics** – Visualize historical electricity usage and consumption trends.
- **Model Performance** – Explore and compare Machine Learning model performance.
- **Consumption Charts** – Analyze hourly and historical energy usage.
- **Live Clock** – Display current date and time.
- **REST API Integration** – Connect frontend components with the backend.
- **Responsive UI** – Modern dashboard interface.
- **Cloud Deployment** – Independently deployed frontend and backend.

## 🏗️ Project Architecture

```text
                 USER
                   |
                   v
       React + TypeScript Frontend
                   |
                   v
             REST API
                   |
                   v
             FastAPI Backend
                   |
          +--------+--------+
          |                 |
          v                 v
    Random Forest      Historical Energy
      ML Model             Dataset
          |                 |
          +--------+--------+
                   |
                   v
          Predictions & Analytics
                   |
                   v
           Interactive Dashboard
```

## 📂 Folder Structure

```text
WattWise-Energy-Intelligence/
│
├── backend/
│   └── main.py
│
├── frontend/
│   ├── public/
│   │   └── favicon.png
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConsumptionChart.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── StatCard.tsx
│   │   │   └── Topbar.tsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Prediction.tsx
│   │   │   ├── Analytics.tsx
│   │   │   ├── ModelPerformance.tsx
│   │   │   ├── About.tsx
│   │   │   └── Settings.tsx
│   │   │
│   │   ├── services/
│   │   │   └── api.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.ts
│
├── dataset/
│   └── processed_hourly_data.csv
│
├── models/
│   ├── random_forest_model.pkl
│   ├── model_features.pkl
│   └── model_comparison.csv
│
├── requirements.txt
├── .gitignore
└── README.md
```

*Note: This shows the main project files. The original raw dataset is excluded from GitHub because of its large file size. The actual repository may contain additional configuration files.*

## 🛠️ Technologies Used

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Recharts
- Lucide React
- Axios

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic

### Machine Learning & Data Processing
- Scikit-learn
- Pandas
- NumPy
- Joblib
- Random Forest Regressor

### Tools & Deployment
- Visual Studio Code
- Git
- GitHub
- GitHub Desktop
- Vercel
- Render

## 🤖 Machine Learning Model

WattWise uses a **Random Forest Regressor** to forecast electricity consumption using historical consumption information and engineered time-based features.

### Model Features

The prediction pipeline uses features such as:

- Previous hour consumption
- Previous day consumption
- 24-hour rolling average
- Hour of the day
- Day of the week
- Month
- Weekend indicator
- Cyclical time features

### Model Files

| File | Description |
|---|---|
| `random_forest_model.pkl` | Trained Random Forest model |
| `model_features.pkl` | Saved model feature information |
| `model_comparison.csv` | Model comparison results |

## 📊 Dataset

The project uses historical household electricity consumption data.

### Dataset Files

- `household_power_consumption.txt` – Original raw dataset, maintained locally.
- `processed_hourly_data.csv` – Processed hourly electricity consumption data used by the backend.

The processed dataset contains timestamp-based consumption records and engineered features required for prediction and analytics.

## ⚙️ Installation & Setup

Follow these steps to run WattWise locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Swastik0710/WattWise-Energy-Intelligence.git
```

```bash
cd WattWise-Energy-Intelligence
```

### 2. Backend Setup

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
python -m uvicorn backend.main:app --reload
```

**Local Backend URL:**

```text
http://127.0.0.1:8000
```

**Local API Documentation:**

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Start the frontend:

```bash
npm run dev
```

**Local Frontend URL:**

```text
http://localhost:5173
```

Make sure the backend is running before accessing the frontend.

## 🔌 API Endpoints

The FastAPI backend provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks backend and model status |
| GET | `/api/dashboard` | Retrieves dashboard information |
| POST | `/api/predict` | Predicts electricity consumption |
| GET | `/api/analytics` | Retrieves energy analytics |

### Example Prediction Request

```json
{
  "previous_hour": 1.0,
  "previous_day": 1.2,
  "rolling_mean_24": 1.1,
  "hour": 14,
  "day": 2,
  "month": 12
}
```

The API returns the predicted electricity consumption and related prediction information.

## ☁️ Live Deployment

WattWise is deployed using separate cloud platforms for its frontend and backend.

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://watt-wise-energy-intelligence.vercel.app |
| Backend | Render | https://wattwise-backend-fxpj.onrender.com |
| API Documentation | Render | https://wattwise-backend-fxpj.onrender.com/docs |
| Source Code | GitHub | https://github.com/Swastik0710/WattWise-Energy-Intelligence |

### Backend Deployment – Render

**Build Command:**

```bash
pip install -r requirements.txt
```

**Start Command:**

```bash
uvicorn backend.main:app --host 0.0.0.0 --port $PORT
```

Configure the following environment variables in Render:

```text
PYTHON_VERSION=3.13.5
FRONTEND_URL=https://watt-wise-energy-intelligence.vercel.app/
```

### Frontend Deployment – Vercel

| Configuration | Value |
|---|---|
| Framework | Vite |
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Configure this environment variable in Vercel:

```env
VITE_API_URL=https://wattwise-backend-fxpj.onrender.com/api
```

**Important:** The local development URL and deployed backend URL are different.

| Environment | FastAPI Server |
|---|---|
| Local | `http://127.0.0.1:8000` |
| Deployed | `https://wattwise-backend-fxpj.onrender.com` |

The deployed website must use the Render backend URL, not the local `127.0.0.1` address.

## 🔐 Environment Variables

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Frontend API base URL |
| `FRONTEND_URL` | Frontend origin allowed by backend CORS |
| `PYTHON_VERSION` | Python runtime version on Render |

Do not upload private credentials or `.env` files to GitHub.

## 🚀 Future Improvements

- Integration with real-time smart meter data.
- Advanced time-series forecasting models.
- Personalized energy-saving recommendations.
- Electricity bill and cost estimation.
- Anomaly detection for unusual consumption.
- Notifications for unusually high electricity usage.
- Support for multiple household profiles.

## 🎯 Project Objective

The main objective of WattWise is to demonstrate how Machine Learning, data analytics, and modern web technologies can be integrated to develop an intelligent electricity consumption forecasting platform.

It aims to help users understand their energy consumption patterns and make more informed decisions about electricity usage.

## 👨‍💻 Author

**Swastik Bhattacharya**

- GitHub: [Swastik0710](https://github.com/Swastik0710)

---

<p align="center">
  ⚡ <strong>WattWise – Smarter Energy. Better Tomorrow.</strong> 🌱
</p>
