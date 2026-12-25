"use client";

import {
  LayoutDashboard,
  Users,
  Workflow,
  Settings,
  Sparkles,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { AuthUser } from "@/lib/api";

export type NavSection = "Dashboard" | "Leads" | "Automation" | "Settings";

const navItems: {
  label: NavSection;
  description: string;
  icon: typeof LayoutDashboard;
}[] = [
  { label: "Dashboard", description: "Overview & metrics", icon: LayoutDashboard },
  { label: "Leads", description: "Pipeline & contacts", icon: Users },
  { label: "Automation", description: "Web scraper & AI", icon: Workflow },
  { label: "Settings", description: "Gmail & Sheets", icon: Settings },
];

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  user: AuthUser | null;
  onLogout: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Sidebar({
  activeSection,
  onSelectSection,
  user,
  onLogout,
}: SidebarProps) {
  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-slate-800/80 bg-slate-950 text-slate-300">
      {/* Brand */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-800/80 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25">
          <Sparkles className="h-4.5 w-4.5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight text-white">
            LeadFlow AI
          </span>
          <span className="text-[11px] font-medium text-indigo-300/80">
            Smart CRM Suite
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 p-3 pt-4">
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>
        {navItems.map(({ label, description, icon: Icon }) => {
          const isActive = activeSection === label;

          return (
            <button
              key={label}
              onClick={() => onSelectSection(label)}
              className={cn(
                "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-150 cursor-pointer",
                isActive
                  ? "bg-gradient-to-r from-indigo-500/20 via-indigo-500/10 to-transparent text-white shadow-xs ring-1 ring-indigo-400/25"
                  : "text-slate-400 hover:bg-slate-900/80 hover:text-slate-100"
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gradient-to-b from-indigo-400 to-violet-400" />
              )}
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                  isActive
                    ? "bg-indigo-500/20 text-indigo-300"
                    : "bg-slate-900 text-slate-400 group-hover:bg-slate-800 group-hover:text-slate-200"
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium leading-tight">{label}</div>
                <div className="truncate text-[11px] text-slate-500 group-hover:text-slate-400">
                  {description}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer user + logout */}
      <div className="border-t border-slate-800/80 p-3">
        {user && (
          <div className="mb-2 flex items-center gap-3 rounded-xl bg-slate-900/70 p-2.5 ring-1 ring-slate-800/80">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-semibold text-white">
              {getInitials(user.name)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {user.name}
              </p>
              <p className="truncate text-[11px] text-slate-400">{user.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
