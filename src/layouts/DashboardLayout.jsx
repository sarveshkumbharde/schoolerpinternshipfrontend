import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#0f172a] lg:p-0">
      <div className="mx-auto flex min-h-screen max-w-[1850px] bg-shell lg:rounded-[32px] overflow-hidden">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="min-w-0 flex-1 flex flex-col h-screen overflow-y-auto">
          <Navbar onMenu={() => setSidebarOpen(true)} />
          <main className="px-4 pb-6 md:px-6 flex-1"><Outlet /></main>
        </div>
      </div>
    </div>
  );
}
