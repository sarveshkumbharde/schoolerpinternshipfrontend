import { Edit3, Grid2X2, Trash2 } from "lucide-react";

export default function StudentTable({ rows }) {
 const headers = ["No","Students","Roll num","Class","Accom Type","Transport","Location","Contact","Rank","Points","Action"];
 
 const avatarColors = [
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400",
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
    "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
    "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400",
    "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400"
  ];
 
 return (
  <div className="table-scroll overflow-x-auto rounded-2xl border border-border-subtle bg-surface shadow-sm">
   <table className="w-full min-w-[1180px] border-collapse text-left">
    <thead className="bg-border-subtle/30 text-text-muted border-b border-border-subtle">
      <tr>
        {headers.map(h => (
          <th key={h} className="px-5 py-4 text-sm font-semibold tracking-wide">{h}</th>
        ))}
      </tr>
    </thead>
    <tbody className="divide-y divide-border-subtle/50">
      {rows.map((s, index) => {
        const colorClass = avatarColors[index % avatarColors.length];
        return (
        <tr key={s.id} className="group text-[14px] text-text-muted hover:bg-primary/5 transition-colors">
          <td className="px-5 py-4 font-medium">{String(s.id).padStart(2,"0")}</td>
          <td className="px-5 py-4">
            <div className="flex items-center gap-3">
              <div className={`grid size-9 shrink-0 place-items-center rounded-full font-bold ${colorClass}`}>
                {s.name[0]}
              </div>
              <span className="font-semibold text-text-main group-hover:text-primary transition-colors">{s.name}</span>
            </div>
          </td>
          <td className="px-5 py-4">{s.roll}</td>
          <td className="px-5 py-4"><span className="badge bg-border-subtle text-text-muted border border-border-subtle/60">{s.className}</span></td>
          <td className="px-5 py-4">{s.accom}</td>
          <td className="px-5 py-4">{s.transport}</td>
          <td className="px-5 py-4">{s.location}</td>
          <td className="px-5 py-4 font-medium">{s.contact}</td>
          <td className="px-5 py-4">
            <span className={`badge ${s.rank === "A" || s.rank === "A+" ? "bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/20" : "bg-blue-100 text-blue-700 border border-blue-200 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/20"}`}>
              {s.rank}
            </span>
          </td>
          <td className="px-5 py-4 font-semibold text-text-main">{s.points}</td>
          <td className="px-5 py-4">
            <div className="flex gap-2">
              <button aria-label="Edit" className="p-1.5 text-text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"><Edit3 size={18}/></button>
              <button aria-label="Delete" className="p-1.5 text-text-muted hover:text-rose-600 hover:bg-rose-500/10 rounded-lg transition-colors"><Trash2 size={18}/></button>
              <button aria-label="Details" className="p-1.5 text-text-muted hover:text-text-main hover:bg-border-subtle rounded-lg transition-colors"><Grid2X2 size={18}/></button>
            </div>
          </td>
        </tr>
      )})}
    </tbody>
   </table>
  </div>
 )
}
