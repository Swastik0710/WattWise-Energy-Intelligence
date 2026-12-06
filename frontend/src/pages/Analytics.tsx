
import { useEffect, useState } from "react";
import {
  Loader2,
  AlertCircle,
  Activity,
  Database,
  Zap,
  BarChart3,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getAnalyticsData, getDashboardData } from "../services/api";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  Cell,
} from "recharts";

// =========================================
// TYPES
// =========================================

interface AnalyticsResponse {
  overview: {
    hourly_records: number;
    valid_hourly_records: number;
    average_consumption: number;
  };

  hourly_trend: {
    date: string;
    consumption: number;
  }[];

  consumption_distribution: {
    bin: number;
    count: number;
  }[];

  hourly_profile: {
    hour: number;
    consumption: number;
  }[];

  daily_profile: {
    day: string;
    consumption: number;
  }[];

  monthly_profile: {
    month: string;
    consumption: number;
  }[];

  actual_predicted: {
    date: string;
    actual: number;
    predicted: number;
  }[];

  prediction_scatter: {
    actual: number;
    predicted: number;
  }[];

  residual_distribution: {
    bin: number;
    count: number;
  }[];

  feature_importance: {
    feature: string;
    importance: number;
  }[];

  correlation: {
    labels: string[];
    matrix: number[][];
  };
}

interface DashboardResponse {
  consumption_chart: {
    day: string;
    consumption: number;
  }[];
}

// =========================================
// CHART STYLES
// =========================================

const tooltipStyle = {
  backgroundColor: "#0c1729",
  border: "1px solid #334155",
  borderRadius: "12px",
  color: "#fff",
};

const axisStyle = {
  fill: "#94a3b8",
  fontSize: 11,
};

const gridColor = "#263449";

const formatDate = (value: React.ReactNode) => {
  if (typeof value !== "string" && typeof value !== "number") {
    return "";
  }

  const date = new Date(value);

  if (isNaN(date.getTime())) return String(value);

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
  });
};

// =========================================
// REUSABLE CHART PANEL
// =========================================

function ChartPanel({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-5 sm:p-6 min-w-0">
      <div className="mb-6">
        <h2 className="text-lg sm:text-xl font-semibold text-white">
          {title}
        </h2>

        <p className="text-sm text-slate-400 mt-1">
          {description}
        </p>
      </div>

      {children}
    </section>
  );
}

// =========================================
// ANALYTICS PAGE
// =========================================

function Analytics() {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [dashboardData, setDashboardData] =
    useState<DashboardResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [analyticsResponse, dashboardResponse] = await Promise.all([
          getAnalyticsData(),
          getDashboardData(),
        ]);

        setData(analyticsResponse);
        setDashboardData(dashboardResponse);
      } catch (err) {
        console.error(err);
        setError(
          "Unable to load analytics. Please check your backend connection."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080f1e] flex">
        <Sidebar />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <Topbar title="Energy Analytics" />

          <div className="h-96 flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-green-400 mb-4" size={38} />

            <p className="text-slate-400">
              Preparing all 10 analytics visualizations...
            </p>
          </div>
        </main>
      </div>
    );
  }

  // =========================================
  // ERROR
  // =========================================

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#080f1e] flex">
        <Sidebar />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <Topbar title="Energy Analytics" />

          <div className="mt-10 bg-[#111c30] border border-slate-800 rounded-2xl p-10 flex flex-col items-center">
            <AlertCircle className="text-red-400 mb-4" size={38} />

            <p className="text-red-400 text-center">
              {error || "No analytics data available."}
            </p>
          </div>
        </main>
      </div>
    );
  }

  // =========================================
  // DATA PREPARATION
  // =========================================

  const overview = data.overview;

  const dailyConsumption = dashboardData?.consumption_chart ?? [];

  const highestConsumption =
    dailyConsumption.length > 0
      ? dailyConsumption.reduce((max, item) =>
          item.consumption > max.consumption ? item : max
        )
      : null;

  const lowestConsumption =
    dailyConsumption.length > 0
      ? dailyConsumption.reduce((min, item) =>
          item.consumption < min.consumption ? item : min
        )
      : null;

  const maxImportance = Math.max(
    ...data.feature_importance.map((item) => item.importance),
    0.000001
  );

  const scatterValues = data.prediction_scatter.flatMap((item) => [
    item.actual,
    item.predicted,
  ]);

  const scatterMin = scatterValues.length
    ? Math.min(...scatterValues)
    : 0;

  const scatterMax = scatterValues.length
    ? Math.max(...scatterValues)
    : 1;

  // =========================================
  // CORRELATION COLORS
  // =========================================

  const correlationColor = (value: number) => {
    const intensity = Math.abs(value);

    if (value >= 0) {
      return `rgba(239, 68, 68, ${0.12 + intensity * 0.78})`;
    }

    return `rgba(59, 130, 246, ${0.12 + intensity * 0.78})`;
  };

  // =========================================
  // RENDER
  // =========================================

  return (
    <div className="min-h-screen bg-[#080f1e] flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-hidden">
        <Topbar title="Energy Analytics" />

        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Energy Analytics
          </h1>

          <p className="text-slate-400 mt-2">
            Explore household electricity consumption, patterns and machine
            learning predictions.
          </p>
        </div>

        {/* DATASET OVERVIEW */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

          <div className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-slate-400 text-sm">Hourly Records</p>
              <Database className="text-green-400" size={22} />
            </div>

            <h2 className="text-3xl font-bold text-white mt-5">
              {overview.hourly_records.toLocaleString("en-IN")}
            </h2>

            <p className="text-xs text-slate-500 mt-2">
              Total processed hourly records
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-slate-400 text-sm">Valid Hourly Records</p>
              <Activity className="text-blue-400" size={22} />
            </div>

            <h2 className="text-3xl font-bold text-white mt-5">
              {overview.valid_hourly_records.toLocaleString("en-IN")}
            </h2>

            <p className="text-xs text-slate-500 mt-2">
              Records with valid consumption
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-slate-400 text-sm">Average Consumption</p>
              <Zap className="text-orange-400" size={22} />
            </div>

            <h2 className="text-3xl font-bold text-white mt-5">
              {overview.average_consumption.toFixed(3)}
            </h2>

            <p className="text-xs text-slate-500 mt-2">
              Average hourly consumption (kWh)
            </p>
          </div>

        </div>

        {/* HIGHEST AND LOWEST CONSUMPTION */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

          <div className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-red-500/10">
                <TrendingUp className="text-red-400" size={24} />
              </div>

              <div>
                <h2 className="text-white font-semibold">
                  Highest Consumption
                </h2>

                <p className="text-xs text-slate-400">
                  Highest usage day in the displayed period
                </p>
              </div>
            </div>

            <h3 className="text-3xl font-bold text-white">
              {highestConsumption
                ? `${highestConsumption.consumption.toFixed(2)} kWh`
                : "--"}
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              {highestConsumption
                ? formatDate(highestConsumption.day)
                : "No data available"}
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-green-500/10">
                <TrendingDown className="text-green-400" size={24} />
              </div>

              <div>
                <h2 className="text-white font-semibold">
                  Lowest Consumption
                </h2>

                <p className="text-xs text-slate-400">
                  Lowest usage day in the displayed period
                </p>
              </div>
            </div>

            <h3 className="text-3xl font-bold text-white">
              {lowestConsumption
                ? `${lowestConsumption.consumption.toFixed(2)} kWh`
                : "--"}
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              {lowestConsumption
                ? formatDate(lowestConsumption.day)
                : "No data available"}
            </p>
          </div>

        </div>

        <div className="space-y-7">

          {/* GRAPH 1: HOURLY TREND */}

          <ChartPanel
            title="1. Hourly Electricity Consumption Trend"
            description="Household electricity consumption over time"
          >
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.hourly_trend}>
                  <defs>
                    <linearGradient id="hourlyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />

                  <XAxis
                    dataKey="date"
                    tick={axisStyle}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={formatDate}
                    minTickGap={45}
                  />

                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} width={55} />

                  <Tooltip
                    contentStyle={tooltipStyle}
                    labelFormatter={formatDate}
                    formatter={(value) => [`${Number(value).toFixed(3)} kWh`, "Consumption"]}
                  />

                  <Area
                    type="monotone"
                    dataKey="consumption"
                    stroke="#22D3EE"
                    strokeWidth={1.2}
                    fill="url(#hourlyGradient)"
                    dot={false}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 2: DISTRIBUTION */}

          <ChartPanel
            title="2. Consumption Distribution"
            description="Distribution of hourly electricity consumption"
          >
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.consumption_distribution}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="bin" tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={(value) => Number(value).toFixed(1)} />
                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [Number(value).toLocaleString(), "Frequency"]} labelFormatter={(value) => `Consumption: ${Number(value).toFixed(3)} kWh`} />
                  <Bar dataKey="count" fill="#818CF8" radius={[3, 3, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 3: HOURLY PROFILE */}

          <ChartPanel
            title="3. Average Consumption by Hour"
            description="Average electricity consumption during the day"
          >
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.hourly_profile}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="hour" tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}:00`} />
                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} labelFormatter={(value) => `${value}:00`} formatter={(value) => [`${Number(value).toFixed(3)} kWh`, "Average"]} />
                  <Bar dataKey="consumption" radius={[5, 5, 0, 0]} isAnimationActive={false}>
                    {data.hourly_profile.map((item) => (
                      <Cell
                        key={item.hour}
                        fill={item.consumption > overview.average_consumption ? "#3B82A0" : "#A5E1DC"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 4: DAILY PROFILE */}

          <ChartPanel
            title="4. Average Consumption by Day"
            description="Average electricity consumption by weekday"
          >
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.daily_profile}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" tick={axisStyle} tickLine={false} axisLine={false} />
                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${Number(value).toFixed(3)} kWh`, "Average"]} />
                  <Bar dataKey="consumption" radius={[5, 5, 0, 0]} isAnimationActive={false}>
                    {data.daily_profile.map((item, index) => (
                      <Cell key={item.day} fill={index >= 5 ? "#7C3AED" : "#C4B5FD"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 5: MONTHLY PROFILE */}

          <ChartPanel
            title="5. Monthly Consumption Pattern"
            description="Average electricity consumption by month"
          >
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.monthly_profile}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" tick={axisStyle} tickLine={false} axisLine={false} />
                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${Number(value).toFixed(3)} kWh`, "Average"]} />
                  <Line
                    type="monotone"
                    dataKey="consumption"
                    stroke="#A78BFA"
                    strokeWidth={3}
                    dot={false}
                    activeDot={{ r: 5 }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 6: ACTUAL VS PREDICTED */}

          <ChartPanel
            title="6. Actual vs Predicted Consumption"
            description="Actual and predicted electricity consumption over the first 300 test records"
          >
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.actual_predicted}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={formatDate} minTickGap={35} />
                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} labelFormatter={formatDate} formatter={(value) => [`${Number(value).toFixed(3)} kWh`]} />
                  <Legend />
                  <Line type="monotone" dataKey="actual" name="Actual" stroke="#22D3EE" strokeWidth={1.8} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="predicted" name="Predicted" stroke="#A78BFA" strokeWidth={1.8} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 7: PREDICTION SCATTER */}

          <ChartPanel
            title="7. Prediction Accuracy Scatter Plot"
            description="Actual versus predicted values across the chronological test set"
          >
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="actual" name="Actual" domain={["auto", "auto"]} tick={axisStyle} />
                  <YAxis type="number" dataKey="predicted" name="Predicted" domain={["auto", "auto"]} tick={axisStyle} />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={tooltipStyle} formatter={(value) => Number(value).toFixed(3)} />
                  <ReferenceLine segment={[{ x: scatterMin, y: scatterMin }, { x: scatterMax, y: scatterMax }]} stroke="#F472B6" strokeDasharray="6 5" />
                  <Scatter
                    name="Predictions"
                    data={data.prediction_scatter}
                    fill="#7DD3FC"
                    fillOpacity={0.35}
                    isAnimationActive={false}
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 8: RESIDUAL DISTRIBUTION */}

          <ChartPanel
            title="8. Prediction Error Distribution"
            description="Distribution of prediction residuals (actual minus predicted)"
          >
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.residual_distribution}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="bin" tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={(value) => Number(value).toFixed(1)} />
                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} labelFormatter={(value) => `Residual: ${Number(value).toFixed(3)}`} formatter={(value) => [Number(value).toLocaleString(), "Frequency"]} />
                  <Bar dataKey="count" fill="#F472B6" radius={[3, 3, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 9: FEATURE IMPORTANCE */}

          <ChartPanel
            title="9. Feature Importance"
            description="Features influencing Random Forest predictions"
          >
            <div style={{ height: Math.max(320, data.feature_importance.length * 42) }} className="w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.feature_importance} layout="vertical" margin={{ left: 20, right: 25, top: 5, bottom: 5 }}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tick={axisStyle} tickLine={false} axisLine={false} domain={[0, "auto"]} />
                  <YAxis type="category" dataKey="feature" width={135} tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [Number(value).toFixed(5), "Importance"]} />
                  <Bar dataKey="importance" radius={[0, 5, 5, 0]} isAnimationActive={false}>
                    {data.feature_importance.map((item) => (
                      <Cell
                        key={item.feature}
                        fill={`rgba(103, 232, 249, ${0.35 + (item.importance / maxImportance) * 0.65})`}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* GRAPH 10: CORRELATION HEATMAP */}

          <ChartPanel
            title="10. Feature Correlation Heatmap"
            description="Correlation between energy consumption and engineered features"
          >
            <div className="overflow-x-auto">
              <div
                className="grid gap-1 min-w-[600px]"
                style={{
                  gridTemplateColumns: `125px repeat(${data.correlation.labels.length}, minmax(55px, 1fr))`,
                }}
              >
                <div />

                {data.correlation.labels.map((label) => (
                  <div key={label} className="text-[10px] sm:text-xs text-slate-400 text-center font-medium p-2 break-words">
                    {label}
                  </div>
                ))}

                {data.correlation.labels.map((rowLabel, rowIndex) => (
                  <div key={`row-${rowLabel}`} className="contents">
                    <div className="flex items-center text-[10px] sm:text-xs text-slate-300 font-medium pr-2 break-words">
                      {rowLabel}
                    </div>

                    {data.correlation.matrix[rowIndex].map((value, columnIndex) => (
                      <div
                        key={`${rowIndex}-${columnIndex}`}
                        title={`${rowLabel} vs ${data.correlation.labels[columnIndex]}: ${value.toFixed(2)}`}
                        className="aspect-square rounded-md flex items-center justify-center text-[10px] sm:text-xs font-semibold text-white"
                        style={{ backgroundColor: correlationColor(value) }}
                      >
                        {value.toFixed(2)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-red-500" />
                Positive correlation
              </div>

              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-blue-500" />
                Negative correlation
              </div>

              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-slate-500" />
                Weak correlation
              </div>
            </div>
          </ChartPanel>

        </div>

        {/* FOOTER NOTE */}

        <div className="mt-8 flex items-center gap-3 bg-[#111c30] border border-slate-800 rounded-xl p-4">
          <BarChart3 className="text-green-400 shrink-0" size={20} />

          <p className="text-xs text-slate-400">
            Visualizations are calculated using the original household electricity
            dataset, trained Random Forest model and chronological test set.
          </p>
        </div>

      </main>
    </div>
  );
}

export default Analytics;
