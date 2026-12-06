
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
  BrainCircuit,
  Target,
  Activity,
  BarChart3,
  CheckCircle2,
  TrendingDown,
  Award,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const modelData = [
  {
    model: "Original",
    MAE: 0.367787,
    RMSE: 0.552755,
    "R² Score": 0.624013,
  },
  {
    model: "Improved",
    MAE: 0.337291,
    RMSE: 0.483943,
    "R² Score": 0.578036,
  },
];

function Performance() {
  return (
    <div className="min-h-screen bg-[#080f1e] flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <Topbar title="Model Performance" />

        <p className="text-slate-400 mb-8">
          Evaluate and compare machine learning model performance.
        </p>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <div className="group bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/40">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-slate-400">
                Active Model
              </p>
              <div className="p-3 rounded-xl bg-green-400/10">
                <BrainCircuit className="text-green-400" size={22} />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white">
              Random Forest
            </h2>

            <p className="text-xs text-green-400 mt-3 flex items-center gap-1">
              <CheckCircle2 size={14} />
              Connected to backend
            </p>
          </div>

          <div className="group bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-slate-400">
                Best MAE
              </p>
              <div className="p-3 rounded-xl bg-blue-400/10">
                <Target className="text-blue-400" size={22} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white tabular-nums">
              0.337291
            </h2>

            <p className="text-xs text-slate-500 mt-3">
              Improved Random Forest
            </p>
          </div>

          <div className="group bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-slate-400">
                Best R² Score
              </p>
              <div className="p-3 rounded-xl bg-purple-400/10">
                <Activity className="text-purple-400" size={22} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white tabular-nums">
              0.624013
            </h2>

            <p className="text-xs text-slate-500 mt-3">
              Original Random Forest
            </p>
          </div>
        </div>

        {/* Model Comparison Chart */}
        <div className="mt-8 bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Model Comparison
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Original vs Improved Random Forest
              </p>
            </div>

            <div className="flex items-center gap-2 bg-green-400/10 border border-green-400/10 rounded-lg px-3 py-2 w-fit">
              <Award size={17} className="text-green-400" />
              <span className="text-xs text-green-400 font-medium">
                Model Evaluation
              </span>
            </div>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={modelData}
                margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#263449"
                  vertical={false}
                />

                <XAxis
                  dataKey="model"
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={65}
                  domain={[0, 0.7]}
                />

                <Tooltip
                  cursor={{ fill: "#263449", opacity: 0.25 }}
                  contentStyle={{
                    backgroundColor: "#0c1729",
                    border: "1px solid #334155",
                    borderRadius: "12px",
                    padding: "12px",
                    color: "#fff",
                  }}
                  formatter={(value) => [
                    Number(value).toFixed(6),
                  ]}
                />

                <Legend
                  wrapperStyle={{
                    color: "#94a3b8",
                    fontSize: "12px",
                    paddingTop: "15px",
                  }}
                />

                <Bar
                  dataKey="MAE"
                  fill="#22c55e"
                  radius={[5, 5, 0, 0]}
                />

                <Bar
                  dataKey="RMSE"
                  fill="#3b82f6"
                  radius={[5, 5, 0, 0]}
                />

                <Bar
                  dataKey="R² Score"
                  fill="#a78bfa"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-xs text-slate-500 mt-3">
            Lower MAE and RMSE are better. Higher R² indicates a better fit.
          </p>
        </div>

        {/* Detailed Metrics */}
        <div className="mt-8 bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="text-green-400" size={22} />

            <div>
              <h2 className="text-xl font-semibold text-white">
                Detailed Metrics
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Evaluation results for both models
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400 text-sm">
                  <th className="py-4 px-3">Model</th>
                  <th className="py-4 px-3">MAE</th>
                  <th className="py-4 px-3">RMSE</th>
                  <th className="py-4 px-3">R² Score</th>
                </tr>
              </thead>

              <tbody>
                {modelData.map((model) => (
                  <tr
                    key={model.model}
                    className="border-b border-slate-800 text-white hover:bg-white/[0.02] transition"
                  >
                    <td className="py-5 px-3 font-medium">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-400" />
                        Random Forest ({model.model})
                      </div>
                    </td>

                    <td className="py-5 px-3 tabular-nums">
                      {model.MAE.toFixed(6)}
                      {model.model === "Improved" && (
                        <span className="ml-2 text-xs text-green-400">
                          Best
                        </span>
                      )}
                    </td>

                    <td className="py-5 px-3 tabular-nums">
                      {model.RMSE.toFixed(6)}
                      {model.model === "Improved" && (
                        <span className="ml-2 text-xs text-green-400">
                          Best
                        </span>
                      )}
                    </td>

                    <td className="py-5 px-3 tabular-nums">
                      {model["R² Score"].toFixed(6)}
                      {model.model === "Original" && (
                        <span className="ml-2 text-xs text-green-400">
                          Best
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Metric Explanations */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-white mb-5">
            Understanding Evaluation Metrics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#111c30] border border-slate-800 rounded-xl p-5">
              <TrendingDown className="text-green-400 mb-3" size={22} />
              <h3 className="font-semibold text-white">MAE</h3>
              <p className="text-sm text-slate-400 mt-2">
                Mean Absolute Error measures the average absolute difference between actual and predicted consumption.
              </p>
              <p className="text-xs text-green-400 mt-4">
                Lower is better
              </p>
            </div>

            <div className="bg-[#111c30] border border-slate-800 rounded-xl p-5">
              <Target className="text-blue-400 mb-3" size={22} />
              <h3 className="font-semibold text-white">RMSE</h3>
              <p className="text-sm text-slate-400 mt-2">
                Root Mean Squared Error gives greater weight to larger prediction errors.
              </p>
              <p className="text-xs text-blue-400 mt-4">
                Lower is better
              </p>
            </div>

            <div className="bg-[#111c30] border border-slate-800 rounded-xl p-5">
              <Activity className="text-purple-400 mb-3" size={22} />
              <h3 className="font-semibold text-white">R² Score</h3>
              <p className="text-sm text-slate-400 mt-2">
                R-squared indicates how much variation in actual consumption is explained by the model.
              </p>
              <p className="text-xs text-purple-400 mt-4">
                Higher is better
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Performance;
