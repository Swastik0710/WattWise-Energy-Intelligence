
import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Leaf } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface TopbarProps {
  title: string;
}

function Topbar({ title }: TopbarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentPage =
    location.pathname === "/"
      ? "Dashboard"
      : title;

  return (
    <header className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-8 pb-6 border-b border-slate-800">
      <div className="pl-12 lg:pl-0">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <Leaf size={14} className="text-green-400" />
          <Link
            to="/"
            className="hover:text-green-400 transition"
          >
            WattWise
          </Link>
          <span>/</span>
          <span className="text-slate-400">{currentPage}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:gap-5 pl-12 lg:pl-0">
        <div className="flex items-center gap-2.5 bg-[#111c30] border border-slate-800 rounded-xl px-3 py-2.5">
          <CalendarDays size={17} className="text-green-400" />
          <span className="text-xs sm:text-sm text-slate-300">
            {currentTime.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

        <div className="flex items-center gap-2.5 bg-[#111c30] border border-slate-800 rounded-xl px-3 py-2.5">
          <Clock3 size={17} className="text-green-400" />
          <span className="text-xs sm:text-sm text-slate-300 tabular-nums">
            {currentTime.toLocaleTimeString("en-IN")}
          </span>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
