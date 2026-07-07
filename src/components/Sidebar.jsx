import { NavLink } from "react-router-dom";
import { School, ChevronRight, PlusIcon, Home, LogOut, AlertTriangle, X } from "lucide-react";

const items = [
  { label: "Dashboard", to: "/", icon: Home },
  { label: "Onboard New School", to: "/onboarding", icon: PlusIcon },
  { label: "Review pending approvals", to: "/pending-approvals", icon: AlertTriangle },
  // { label: "Fees", to: "/fees", icon: CircleDollarSign, arrow: true },
  { label: "View all schools", to: "/schools", icon: School },
  // { label: "Time Table", to: "/timetable", icon: Clock3 },
  // { label: "Message", to: "/messages", icon: MessageSquare },
  // { label: "Settings", to: "/settings", icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button aria-label="Close menu overlay" onClick={onClose} className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 m-0 w-[280px] bg-slate-950 p-5 text-white shadow-2xl transition-transform duration-300 lg:sticky lg:top-0 lg:m-4 lg:h-[calc(100vh-32px)] lg:w-[260px] lg:translate-x-0 lg:rounded-3xl lg:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-full flex-col">
          <div className="mb-8 flex items-center justify-between px-1 py-1">
            <NavLink to="/" onClick={onClose} className="flex items-center gap-3 transition-opacity hover:opacity-80">
              <span className="grid size-11 place-items-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-600/30">S</span>
              <span className="text-xl font-bold tracking-wide">School ERP</span>
            </NavLink>
            <button onClick={onClose} className="rounded-lg p-1 text-gray-400 hover:bg-white/10 lg:hidden"><X size={24} /></button>
          </div>
          <nav className="space-y-1.5 flex-1 overflow-y-auto">
            {items.map(({ label, to, icon: Icon, arrow }) => (
              <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `group flex items-center gap-4 rounded-xl px-4 py-3.5 text-[15px] font-medium transition-all duration-200 ${isActive ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}>
                {({ isActive }) => (
                  <>
                    <Icon size={22} strokeWidth={isActive ? 2 : 1.8} className={`transition-transform duration-200 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                    <span>{label}</span>
                    {arrow && <ChevronRight className="ml-auto" size={18} />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="pt-6">
            <button className="flex w-full items-center gap-4 rounded-xl border border-white/5 bg-white/5 px-4 py-3.5 text-left text-[15px] font-medium text-gray-400 transition-all hover:bg-white/10 hover:text-white">
              <LogOut size={22} strokeWidth={1.8} className="text-gray-500 transition-colors group-hover:text-white" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
