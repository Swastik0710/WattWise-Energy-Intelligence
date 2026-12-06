
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Zap,
  TrendingUp,
  TrendingDown,
  Minus,
  Loader2,
  Activity,
  Clock,
  CalendarDays,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { predictConsumption } from "../services/api";

interface PredictionResult {
  predicted_consumption: number;
  previous_hour: number;
  difference: number;
  trend: string;
  unit: string;
}

function Prediction() {
  const [formData, setFormData] = useState({
    previous_hour: 1.0,
    previous_day: 1.2,
    rolling_mean_24: 1.1,
    hour: 12,
    day: 1,
    month: 12,
  });

  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: Number(value),
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await predictConsumption(formData);
      setResult(response);
    } catch {
      setError("Prediction failed. Please check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const TrendIcon =
    result?.trend === "increase"
      ? TrendingUp
      : result?.trend === "decrease"
        ? TrendingDown
        : Minus;

  const trendColor =
    result?.trend === "increase"
      ? "text-red-400"
      : result?.trend === "decrease"
        ? "text-green-400"
        : "text-slate-400";

  const inputClass =
    "w-full bg-[#080f1e] border border-slate-700 rounded-xl px-4 py-3 text-white outline-none transition-all duration-200 focus:border-green-400 focus:ring-2 focus:ring-green-400/10 hover:border-slate-600";

  return (
    <div className="min-h-screen bg-[#080f1e] flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <Topbar title="Electricity Prediction" />

          <p className="text-slate-400 mb-8">
            Predict your household electricity consumption using machine learning.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-2 bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-7">
                <div className="p-3 rounded-xl bg-green-400/10">
                  <Activity size={22} className="text-green-400" />
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Consumption Details
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Enter the required input parameters
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  {
                    label: "Previous Hour Consumption",
                    name: "previous_hour",
                  },
                  {
                    label: "Previous Day Consumption",
                    name: "previous_day",
                  },
                  {
                    label: "24-Hour Rolling Average",
                    name: "rolling_mean_24",
                  },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm text-slate-300 mb-2">
                      {field.label}
                      <span className="text-slate-500"> (kWh)</span>
                    </label>

                    <input
                      type="number"
                      name={field.name}
                      step="0.001"
                      min="0"
                      required
                      value={formData[field.name as keyof typeof formData]}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                ))}

                <div>
                  <label className="flex items-center gap-2 text-sm text-slate-300 mb-2">
                    <Clock size={15} className="text-green-400" />
                    Hour of the Day
                  </label>

                  <select
                    name="hour"
                    value={formData.hour}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {Array.from({ length: 24 }, (_, i) => (
                      <option key={i} value={i}>
                        {i.toString().padStart(2, "0")}:00
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-slate-300 mb-2">
                    <CalendarDays size={15} className="text-green-400" />
                    Day of the Week
                  </label>

                  <select
                    name="day"
                    value={formData.day}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {[
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday",
                    ].map((day, index) => (
                      <option key={day} value={index}>
                        {day}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-slate-300 mb-2">
                    <CalendarDays size={15} className="text-green-400" />
                    Month
                  </label>

                  <select
                    name="month"
                    value={formData.month}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {[
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].map((month, index) => (
                      <option key={month} value={index + 1}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-8 w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-green-500/10"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Generating Prediction...
                  </>
                ) : (
                  <>
                    <Zap size={20} />
                    Predict Consumption
                  </>
                )}
              </button>

              {error && (
                <div className="mt-4 p-3 rounded-lg bg-red-400/10 border border-red-400/20">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}
            </form>

            <div className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-7">
                <div className="p-3 rounded-xl bg-green-400/10">
                  <Zap size={22} className="text-green-400" />
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Prediction Result
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Model output
                  </p>
                </div>
              </div>

              {loading ? (
                <div className="h-64 flex flex-col items-center justify-center">
                  <Loader2
                    size={38}
                    className="text-green-400 animate-spin mb-4"
                  />
                  <p className="text-slate-400 text-sm">
                    Analyzing consumption...
                  </p>
                </div>
              ) : result ? (
                <div>
                  <p className="text-sm text-slate-400 mb-3">
                    Predicted Consumption
                  </p>

                  <div className="flex items-baseline gap-2">
                    <h3 className="text-4xl sm:text-5xl font-bold text-green-400 tracking-tight">
                      {result.predicted_consumption.toFixed(3)}
                    </h3>

                    <span className="text-sm text-slate-400">
                      {result.unit}
                    </span>
                  </div>

                  <div className="mt-8 p-4 rounded-xl bg-[#080f1e] border border-slate-800">
                    <div className="flex items-center gap-2 mb-4">
                      <TrendIcon
                        size={21}
                        className={trendColor}
                      />

                      <span className={`font-semibold capitalize ${trendColor}`}>
                        {result.trend}
                      </span>
                    </div>

                    <p className="text-sm text-slate-400">
                      Difference from previous hour
                    </p>

                    <p className="text-xl font-semibold text-white mt-2">
                      {result.difference > 0 ? "+" : ""}
                      {result.difference.toFixed(3)} {result.unit}
                    </p>
                  </div>

                  <div className="mt-5 p-4 rounded-xl bg-green-400/5 border border-green-400/10">
                    <p className="text-xs text-slate-400">
                      Previous Hour Consumption
                    </p>

                    <p className="text-lg font-semibold text-white mt-1">
                      {result.previous_hour.toFixed(3)} {result.unit}
                    </p>
                  </div>

                  <p className="text-xs text-slate-500 mt-5">
                    Prediction generated by the Random Forest model.
                  </p>
                </div>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-center">
                  <div className="p-5 rounded-full bg-green-400/5 mb-4">
                    <Zap size={36} className="text-slate-500" />
                  </div>

                  <p className="text-slate-300 font-medium">
                    Awaiting Prediction
                  </p>

                  <p className="text-sm text-slate-500 mt-2 max-w-[220px]">
                    Enter your consumption details and generate a prediction.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Prediction;
