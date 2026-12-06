
import { useEffect, useState } from "react";
import {
  User,
  BrainCircuit,
  Server,
  Info,
  CheckCircle2,
  Loader2,
  Leaf,
  RefreshCw,
  Cpu,
  Zap,
  ShieldCheck,
  Globe,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getHealthStatus } from "../services/api";

interface HealthStatus {
  status: string;
  model: string;
  features: number;
}

function Settings() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const checkHealth = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getHealthStatus();
      setHealth(response);
    } catch {
      setHealth(null);
      setError("Unable to connect to the backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const isConnected = health?.status === "online";

  return (
    <div className="min-h-screen bg-[#080f1e] flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <Topbar title="Settings" />

        <p className="text-slate-400 mb-8">
          Application information and system configuration.
        </p>

        <div className="max-w-5xl space-y-6">

          {/* User Profile */}
          <section className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-green-400/20 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-green-400/10">
                <User className="text-green-400" size={22} />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-white">
                  User Profile
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Profile information
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-green-400/10 border border-green-400/10 flex items-center justify-center">
                <User className="text-green-400" size={30} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white">
                  WattWise User
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Energy Monitoring Dashboard
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-green-400 mt-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Demo Account
                </span>
              </div>
            </div>

            <div className="border-t border-slate-800 mt-6 pt-4">
              <p className="text-xs text-slate-500">
                This is a demonstration profile. User authentication is not
                currently configured.
              </p>
            </div>
          </section>

          {/* Machine Learning Model */}
          <section className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-blue-400/20 transition-all duration-300">
            <div className="flex items-center gap-3 mb-7">
              <div className="p-3 rounded-xl bg-blue-400/10">
                <BrainCircuit className="text-blue-400" size={22} />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-white">
                  Machine Learning Model
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Prediction engine configuration
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#080f1e] border border-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                  <BrainCircuit size={17} />
                  Model Name
                </div>
                <p className="text-white font-semibold break-all">
                  {health?.model ?? "RandomForestRegressor"}
                </p>
              </div>

              <div className="bg-[#080f1e] border border-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                  <Cpu size={17} />
                  Model Type
                </div>
                <p className="text-white font-semibold">
                  Regression
                </p>
              </div>

              <div className="bg-[#080f1e] border border-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                  <Zap size={17} />
                  Prediction Target
                </div>
                <p className="text-white font-semibold">
                  Electricity Consumption
                </p>
              </div>

              <div className="bg-[#080f1e] border border-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                  <ActivityIcon />
                  Model Features
                </div>
                <p className="text-white font-semibold">
                  {health?.features ?? "--"} Features
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 bg-green-400/5 border border-green-400/10 rounded-xl p-4">
              <div className="flex items-center gap-2">
                <ShieldCheck size={19} className="text-green-400" />
                <span className="text-sm text-slate-300">
                  Prediction Unit
                </span>
              </div>

              <span className="text-sm font-semibold text-green-400">
                kWh
              </span>
            </div>
          </section>

          {/* Backend Connection */}
          <section className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-purple-400/20 transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-400/10">
                  <Server className="text-purple-400" size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Backend Connection
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    FastAPI server health
                  </p>
                </div>
              </div>

              <button
                onClick={checkHealth}
                disabled={loading}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-400/10 border border-purple-400/20 text-purple-400 text-sm font-medium hover:bg-purple-400/20 disabled:opacity-50 transition-all"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh Status
              </button>
            </div>

            <div className="bg-[#080f1e] border border-slate-800 rounded-xl p-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-white font-medium">
                    FastAPI Server
                  </p>
                  <p className="text-sm text-slate-400 mt-2 break-all">
                    https://wattwise-backend-fxpj.onrender.com
                  </p>
                </div>

                {loading ? (
                  <span className="flex items-center gap-2 text-slate-400 text-sm">
                    <Loader2 size={17} className="animate-spin" />
                    Checking...
                  </span>
                ) : (
                  <span
                    className={`flex items-center gap-2 text-sm font-medium ${
                      isConnected ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isConnected ? "bg-green-400" : "bg-red-400"
                      }`}
                    />
                    {isConnected ? "Connected" : "Disconnected"}
                  </span>
                )}
              </div>

              {error && (
                <p className="text-sm text-red-400 mt-4">
                  {error}
                </p>
              )}

              {isConnected && !loading && (
                <div className="border-t border-slate-800 mt-4 pt-4 flex items-center gap-2 text-xs text-green-400">
                  <CheckCircle2 size={15} />
                  Backend health check successful
                </div>
              )}
            </div>
          </section>

          {/* About WattWise */}
          <section className="bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-green-400/20 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-orange-400/10">
                <Info className="text-orange-400" size={22} />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-white">
                  About WattWise
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Application information
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <div className="p-3 bg-green-500 rounded-xl">
                <Leaf className="text-white" size={25} />
              </div>

              <div>
                <h3 className="text-white font-bold text-xl">
                  WattWise
                </h3>
                <p className="text-xs text-green-400 mt-1">
                  Energy Intelligence
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              WattWise is an intelligent household electricity consumption
              monitoring and prediction platform powered by machine learning.
              It uses a Random Forest regression model to forecast energy
              consumption and help users understand their electricity usage
              patterns.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="flex items-center gap-3 bg-[#080f1e] rounded-xl p-4">
                <Globe size={19} className="text-green-400" />
                <div>
                  <p className="text-xs text-slate-500">Platform</p>
                  <p className="text-sm text-white font-medium">
                    Web Application
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#080f1e] rounded-xl p-4">
                <CheckCircle2 size={19} className="text-green-400" />
                <div>
                  <p className="text-xs text-slate-500">Version</p>
                  <p className="text-sm text-white font-medium">
                    1.0.0
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="text-center py-4">
            <p className="text-xs text-slate-600">
              WattWise · Energy Intelligence · Version 1.0.0
            </p>
            <p className="text-xs text-slate-600 mt-2">
              Made with ❤️ by <span className="text-green-400 font-medium">Swastik Bhattacharya</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function ActivityIcon() {
  return <Cpu size={17} />;
}

export default Settings;
