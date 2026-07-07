import { ArrowLeft, Bell, Menu, MessageSquare, Search, Settings, ChevronDown, Moon, Sun, Laptop } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

export default function Navbar({ onMenu }) {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  
  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else setTheme('light');
  };

  return (
    <header className="flex h-[92px] items-center gap-4 px-4 md:px-8">
      <button onClick={onMenu} className="grid size-11 place-items-center rounded-xl bg-surface shadow-sm border border-border-subtle text-text-muted lg:hidden hover:bg-border-subtle transition-colors"><Menu size={20} /></button>
      <button onClick={() => navigate(-1)} className="hidden size-11 place-items-center rounded-xl bg-surface shadow-sm border border-border-subtle text-text-muted hover:text-text-main hover:bg-border-subtle transition-colors sm:grid"><ArrowLeft size={20} /></button>
      
      <label className="flex h-11 w-full max-w-[400px] items-center gap-3 rounded-full bg-surface border border-border-subtle px-4 text-text-muted shadow-sm focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 transition-all">
        <Search size={18} />
        <input className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-text-muted text-text-main" placeholder="Search students, teachers, or schools..." />
      </label>
      
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <button onClick={cycleTheme} className="icon-button" aria-label="Toggle theme">
          {theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="icon-button relative">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-red-500 ring-2 ring-surface"></span>
        </button>
        <button className="icon-button hidden sm:grid"><Settings size={20} /></button>
        
        <div className="ml-1 sm:ml-2 flex items-center gap-3 sm:pl-3 sm:border-l border-border-subtle cursor-pointer group">
          <div className="size-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 p-[2px] shadow-sm transition-transform group-hover:scale-105">
            <div className="grid h-full place-items-center rounded-full bg-surface border-2 border-surface">
              <span className="font-bold text-primary text-sm">SA</span>
            </div>
          </div>
          <div className="hidden md:block text-sm text-left">
            <p className="font-semibold text-text-main leading-tight">Super Admin</p>
            <p className="text-text-muted text-xs font-medium">Super Admin</p>
          </div>
          <ChevronDown size={16} className="text-text-muted group-hover:text-text-main transition-colors hidden md:block" />
        </div>
      </div>
    </header>
  );
}
