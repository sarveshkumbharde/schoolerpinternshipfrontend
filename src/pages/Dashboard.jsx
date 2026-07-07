import { ChevronRight, School, GraduationCap, Users, Clock } from "lucide-react";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <div className="pb-10 space-y-6">
      <section className="card relative overflow-hidden p-8 md:p-10 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white border-0">
        <div className="relative z-10 md:w-2/3">
          <h1 className="text-3xl font-bold md:text-4xl leading-tight">Welcome back, Super Admin!</h1>
          <p className="mt-4 text-[17px] text-indigo-100 leading-relaxed max-w-lg">Manage your school operations with ease. Stay updated on academics, attendance, finances, and more—all in one place.</p>
        </div>
        {/* Decorative elements */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-20 pointer-events-none hidden md:block">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="absolute right-10 top-1/2 -translate-y-1/2 text-9xl opacity-90 hidden md:block select-none drop-shadow-2xl">👩‍💻</div>
      </section>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Schools" value="42" icon={School} tone="blue" trend="up" trendValue="3" />
        <StatCard title="Total Teachers" value="1,240" icon={GraduationCap} tone="purple" trend="up" trendValue="15" />
        <StatCard title="Total Students" value="34,500" icon={Users} tone="green" trend="up" trendValue="120" />
        <StatCard title="Pending Requests" value="8" icon={Clock} tone="yellow" />
      </div>
    </div>
  );
}
