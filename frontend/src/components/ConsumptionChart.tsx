
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ConsumptionChartProps {
  data: {
    day: string;
    consumption: number;
  }[];
  loading?: boolean;
}

function ConsumptionChart({
  data,
  loading = false,
}: ConsumptionChartProps) {
  return (
    <div className="mt-8 bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Electricity Consumption
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Household electricity consumption trend
          </p>
        </div>

        <div className="flex items-center gap-2 bg-green-400/10 border border-green-400/10 rounded-lg px-3 py-2 w-fit">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-xs text-green-400 font-medium">
            Consumption (kWh)
          </span>
        </div>
      </div>

      <div className="h-[320px] w-full">
        {loading ? (
          <div className="h-full flex items-center justify-center text-slate-400 text-sm">
            Loading consumption data...
          </div>
        ) : data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-500 text-sm">
            No consumption data available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
            >
              <defs>
                <linearGradient
                  id="consumptionGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#22c55e"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="#22c55e"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#263449"
                vertical={false}
              />

              <XAxis
                dataKey="day"
                stroke="#64748b"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                interval={0}
                angle={-45}
                textAnchor="end"
                height={65}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return date.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                  });
                }}
              />

              <YAxis
                stroke="#64748b"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={55}
              />

              <Tooltip
                cursor={{
                  stroke: "#64748b",
                  strokeDasharray: "4 4",
                }}
                contentStyle={{
                  backgroundColor: "#0c1729",
                  border: "1px solid #334155",
                  borderRadius: "12px",
                  padding: "12px",
                  color: "#fff",
                }}
                labelStyle={{
                  color: "#94a3b8",
                  marginBottom: "6px",
                }}
                formatter={(value) => [
                  `${Number(value).toFixed(3)} kWh`,
                  "Consumption",
                ]}
              />

              <Area
                type="monotone"
                dataKey="consumption"
                stroke="#22c55e"
                strokeWidth={2.5}
                fill="url(#consumptionGradient)"
                activeDot={{
                  r: 6,
                  fill: "#22c55e",
                  stroke: "#0c1729",
                  strokeWidth: 3,
                }}
                dot={false}
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default ConsumptionChart;
