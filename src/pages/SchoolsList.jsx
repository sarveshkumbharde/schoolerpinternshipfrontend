import { useState } from "react";
import { schoolsData } from "../data/schools";
import { MapPin, Mail, Phone, Hash, Search, SlidersHorizontal, MoreHorizontal } from "lucide-react";

export default function SchoolsList() {
  const [query, setQuery] = useState("");
  const schools = schoolsData.filter(s => s.status === "approved" && s.schoolName.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="py-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-main md:text-4xl">All Schools</h1>
          <p className="mt-2 text-text-muted">Manage your affiliated schools.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="grid size-11 place-items-center rounded-xl border border-border-subtle bg-surface text-text-muted hover:text-text-main hover:bg-border-subtle transition-colors shadow-sm">
            <SlidersHorizontal size={20} />
          </button>
          <label className="flex h-11 min-w-[260px] items-center gap-3 rounded-xl bg-surface border border-border-subtle px-4 text-text-muted shadow-sm focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 transition-all">
            <Search size={18} />
            <input 
              value={query} 
              onChange={e => setQuery(e.target.value)} 
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-text-muted text-text-main" 
              placeholder="Search schools..."
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {schools.length === 0 ? (
          <div className="col-span-full py-12 text-center text-text-muted bg-surface rounded-xl border border-border-subtle">
            No schools found matching "{query}"
          </div>
        ) : (
          schools.map(school => (
            <div key={school.id} className="card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="size-12 rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 flex items-center justify-center font-bold text-xl">
                    {school.schoolName.charAt(0)}
                  </div>
                  <button className="text-text-muted hover:text-text-main transition-colors p-1 rounded-lg hover:bg-border-subtle">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
                
                <h3 className="text-xl font-bold text-text-main mb-1 truncate" title={school.schoolName}>
                  {school.schoolName}
                </h3>
                <p className="text-sm font-medium text-text-muted flex items-center gap-1.5 mb-6">
                  <Hash size={14} /> {school.schoolCode}
                </p>

                <div className="space-y-3 text-sm text-text-main">
                  <p className="flex items-center gap-3"><Mail size={16} className="text-text-muted"/> <span className="truncate">{school.email}</span></p>
                  <p className="flex items-center gap-3"><Phone size={16} className="text-text-muted"/> {school.phone}</p>
                  <p className="flex items-start gap-3"><MapPin size={16} className="text-text-muted shrink-0 mt-0.5"/> <span className="line-clamp-2">{school.address}, {school.city}, {school.state}</span></p>
                </div>
              </div>
              
              <div className="mt-6 pt-5 border-t border-border-subtle">
                <button className="w-full py-2 bg-border-subtle text-text-main font-medium rounded-lg hover:bg-primary/10 hover:text-primary transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
