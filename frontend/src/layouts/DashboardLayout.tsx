
import { useEffect, useState } from "react";
import { Database, Zap, TrendingUp, Activity } from "lucide-react";
import ConsumptionChart from "../components/ConsumptionChart";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import Topbar from "../components/Topbar";
import { getDashboardData } from "../services/api";

interface DashboardData {
  training_records: number;
  total_consumption: number;
  average_consumption: number;
  consumption_chart: {
    day: string;
    consumption: number;
  }[];
}

function DashboardLayout() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const result = await getDashboardData();
        setData(result);
      } catch {
        setError("Unable to connect to the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-[#080f1e] flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <Topbar title="Dashboard Overview" />

        <p className="text-slate-400 mb-8">
          Monitor your household electricity consumption.
        </p>

        {error && (
          <p className="mb-5 text-red-400">{error}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          <StatCard
            title="Training Records"
            value={
              loading
                ? "..."
                : data?.training_records.toLocaleString() ?? "--"
            }
            subtitle="Processed hourly records"
            icon={Database}
          />

          <StatCard
            title="Total Consumption"
            value={
              loading
                ? "..."
                : `${data?.total_consumption.toFixed(2) ?? "--"} kWh`
            }
            subtitle="Across available records"
            icon={Zap}
          />

          <StatCard
            title="Average Consumption"
            value={
              loading
                ? "..."
                : `${data?.average_consumption.toFixed(3) ?? "--"} kWh`
            }
            subtitle="Average per hour"
            icon={TrendingUp}
          />

          <StatCard
            title="System Status"
            value={
              loading
                ? "Checking..."
                : error
                  ? "Offline"
                  : "Online"
            }
            subtitle="FastAPI backend"
            icon={Activity}
          />
        </div>

        <ConsumptionChart
          data={data?.consumption_chart ?? []}
          loading={loading}
        />
      </main>
    </div>
  );
}

export default DashboardLayout;
