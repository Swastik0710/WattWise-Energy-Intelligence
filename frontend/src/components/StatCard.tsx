
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="group relative overflow-hidden bg-gradient-to-br from-[#142239] to-[#0f1b2e] border border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/40 hover:shadow-xl hover:shadow-green-500/5">
      <div className="absolute -right-8 -top-8 w-28 h-28 bg-green-400/5 rounded-full blur-2xl group-hover:bg-green-400/10 transition-all duration-300" />

      <div className="relative flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400">
          {title}
        </p>

        <div className="p-3 rounded-xl bg-green-400/10 border border-green-400/10 group-hover:bg-green-400/15 transition-colors duration-300">
          <Icon
            size={21}
            className="text-green-400"
            strokeWidth={2}
          />
        </div>
      </div>

      <div className="relative mt-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight tabular-nums">
          {value}
        </h2>

        <p className="text-xs text-slate-500 mt-2">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export default StatCard;
