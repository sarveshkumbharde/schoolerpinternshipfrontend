import { MoreHorizontal } from "lucide-react";
export default function SectionCard({ title, children, className = "", action }) {
  return (
    <section className={`card p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-medium">{title}</h2>
        {action || <button aria-label="More"><MoreHorizontal /></button>}
      </div>
      {children}
    </section>
  );
}
