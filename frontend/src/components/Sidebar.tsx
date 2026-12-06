
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Zap,
  ChartNoAxesCombined,
  BrainCircuit,
  Settings,
  Leaf,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Prediction", path: "/prediction", icon: Zap },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Model Performance", path: "/performance", icon: BrainCircuit },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2.5 bg-[#111c30] border border-slate-700 rounded-xl text-white hover:bg-slate-800 transition"
        aria-label="Toggle navigation"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 w-64 h-screen bg-[#0c1729] border-r border-slate-800 p-6 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center gap-3 mb-12">
          <div className="p-2.5 bg-green-500 rounded-xl shadow-lg shadow-green-500/20">
            <Leaf size={23} className="text-white" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              WattWise
            </h2>
            <p className="text-xs text-slate-500">
              Energy Intelligence
            </p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em]">
            Main Menu
          </p>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `group flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-200 ${
                    isActive
                      ? "bg-green-500/10 text-green-400 border-green-500/20 shadow-sm shadow-green-500/5"
                      : "text-slate-400 border-transparent hover:bg-slate-800/70 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon
                        size={19}
                        className={
                          isActive
                            ? "text-green-400"
                            : "text-slate-500 group-hover:text-white transition"
                        }
                      />
                      <span className="text-sm font-medium">
                        {item.name}
                      </span>
                    </div>

                    <ChevronRight
                      size={16}
                      className={`transition-all duration-200 ${
                        isActive
                          ? "opacity-100 text-green-400"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto pt-8">
          <div className="bg-[#111c30] border border-slate-800 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-50" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>

              <span className="text-xs font-medium text-green-400">
                System Online
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Random Forest Model Connected
            </p>

            <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-600">
                WattWise
              </span>
              <span className="text-[10px] text-slate-600">
                v1.0.0
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
