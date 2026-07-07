import { useState } from "react";
import { schoolsData } from "../data/schools";
import { CheckCircle2, XCircle, Building2, MapPin, Mail, Phone, Hash } from "lucide-react";

export default function PendingApprovals() {
  const [schools, setSchools] = useState(schoolsData.filter(s => s.status === "pending"));

  const handleAction = (id, action) => {
    // In a real app, this would be an API call
    console.log(`School ${id} ${action}`);
    setSchools(schools.filter(s => s.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-main md:text-4xl">Pending Approvals</h1>
        <p className="mt-2 text-text-muted">Review and manage school onboarding requests.</p>
      </div>

      {schools.length === 0 ? (
        <div className="card p-12 flex flex-col items-center justify-center text-center">
          <div className="size-16 bg-surface border border-border-subtle rounded-full flex items-center justify-center text-text-muted mb-4">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="text-xl font-semibold text-text-main">All Caught Up!</h2>
          <p className="text-text-muted mt-2">There are no pending school requests at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {schools.map(school => (
            <div key={school.id} className="card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
              <div className="flex-1 space-y-4 w-full">
                <div className="flex items-start gap-4">
                  <div className="size-12 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 flex items-center justify-center shrink-0 font-bold text-xl">
                    {school.schoolName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text-main flex items-center gap-2">
                      {school.schoolName}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-text-muted font-medium">
                      <span className="flex items-center gap-1"><Hash size={14} /> {school.schoolCode}</span>
                      <span className="hidden sm:inline">&bull;</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {school.city}, {school.state}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-main bg-surface border border-border-subtle rounded-xl p-4 w-full">
                  <p className="flex items-center gap-2"><Mail size={16} className="text-text-muted"/> {school.email}</p>
                  <p className="flex items-center gap-2"><Phone size={16} className="text-text-muted"/> {school.phone}</p>
                  <p className="flex items-start gap-2 sm:col-span-2 mt-1 pt-3 border-t border-border-subtle"><MapPin size={16} className="text-text-muted shrink-0 mt-0.5"/> <span>{school.address}, {school.city}, {school.state} - {school.pincode}</span></p>
                </div>
              </div>

              <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto">
                <button onClick={() => handleAction(school.id, 'accepted')} className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm">
                  <CheckCircle2 size={18} /> Accept
                </button>
                <button onClick={() => handleAction(school.id, 'rejected')} className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 px-5 py-2.5 rounded-xl font-medium transition-colors border border-rose-100 dark:border-rose-500/20 shadow-sm">
                  <XCircle size={18} /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
