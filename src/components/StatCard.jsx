import { MoreHorizontal, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function StatCard({ title, value, icon: Icon, trend, trendValue, tone = "blue" }) {
  const tones = {
    yellow: "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
    lilac: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400",
    blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400",
    green: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
    purple: "bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400"
  };

  return (
    <article className="card p-5 sm:p-6 flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div className={`size-12 rounded-2xl flex items-center justify-center shrink-0 ${tones[tone] || tones.blue}`}>
            {Icon && <Icon size={24} strokeWidth={2} />}
          </div>
          <div>
            <p className="text-[13px] font-semibold text-text-muted uppercase tracking-wider">{title}</p>
            <p className="mt-1 text-2xl sm:text-3xl font-bold text-text-main">{value}</p>
          </div>
        </div>
        <button className="text-text-muted hover:text-text-main transition-colors p-1 rounded-lg hover:bg-border-subtle">
          <MoreHorizontal size={20} />
        </button>
      </div>
      
      {(trend || trendValue) && (
        <div className="flex items-center gap-2 text-[13px] mt-5">
          {trend === "up" ? (
            <span className="flex items-center text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-500/20 px-2 py-1 rounded-md"><ArrowUpRight size={16} className="mr-0.5" /> {trendValue}</span>
          ) : trend === "down" ? (
            <span className="flex items-center text-rose-600 dark:text-rose-400 font-medium bg-rose-50 dark:bg-rose-500/20 px-2 py-1 rounded-md"><ArrowDownRight size={16} className="mr-0.5" /> {trendValue}</span>
          ) : null}
          <span className="text-text-muted font-medium">vs last month</span>
        </div>
      )}
    </article>
  );
}
