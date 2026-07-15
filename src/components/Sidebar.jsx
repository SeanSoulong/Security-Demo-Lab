import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Info,
  Swords,
  ShieldAlert,
  ShieldCheck,
  Award,
  Radar,
  ListChecks,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { sidebarSections } from '../data/content';

const iconMap = {
  LayoutDashboard,
  Info,
  Swords,
  ShieldAlert,
  ShieldCheck,
  Award,
  Radar,
  ListChecks,
  BookOpen,
};

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0.1 }
    );

    sidebarSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className={`sticky top-16 hidden h-[calc(100vh-4rem)] flex-col border-r border-slate-800/60 bg-slate-950/50 transition-all duration-300 lg:flex ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Collapse toggle */}
      <div className="flex items-center justify-end border-b border-slate-800/40 p-2">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-800 hover:text-white"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        <ul className="space-y-0.5">
          {sidebarSections.map(({ id, label, icon }) => {
            const Icon = iconMap[icon];
            const isActive = activeSection === id;

            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setActiveSection(id)}
                  className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-500/10 text-indigo-400'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                  title={isCollapsed ? label : undefined}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-indigo-500 transition-all duration-300" />
                  )}

                  {Icon && (
                    <Icon
                      className={`h-4 w-4 flex-shrink-0 transition-colors duration-200 ${
                        isActive
                          ? 'text-indigo-400'
                          : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    />
                  )}

                  {!isCollapsed && <span>{label}</span>}

                  {/* Tooltip for collapsed */}
                  {isCollapsed && (
                    <span className="pointer-events-none absolute left-full z-50 ml-2 whitespace-nowrap rounded-md bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                      {label}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer badge */}
      {!isCollapsed && (
        <div className="border-t border-slate-800/40 p-3">
          <div className="rounded-lg bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Module
            </p>
            <p className="mt-0.5 text-sm font-bold text-white">
              A01 — Access Control
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[11px] font-medium text-red-400">
                Critical Severity
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
