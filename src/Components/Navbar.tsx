import type { ComponentType } from 'react';
import { CalendarClock, Droplets, Flame, Plus, Shield, Sparkles, Users } from 'lucide-react';

export type NavTab = 'active' | 'roster' | 'teams' | 'planner';

interface NavbarProps {
  activeTab: NavTab | 'detail';
  onTabChange: (tab: NavTab) => void;
  onAddCharacter: () => void;
  buildingCount: number;
  currentResin: number;
  maxResin: number;
}

const navItems: Array<{
  id: NavTab;
  label: string;
  icon: ComponentType<{ className?: string }>;
}> = [
  { id: 'active', label: 'Aktif Buildler', icon: Flame },
  { id: 'roster', label: 'Karakter Havuzu', icon: Users },
  { id: 'teams', label: 'Takım Önerileri', icon: Shield },
  { id: 'planner', label: 'Resin & Mora', icon: CalendarClock },
];

export function Navbar({
  activeTab,
  onTabChange,
  onAddCharacter,
  buildingCount,
  currentResin,
  maxResin,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <button
          onClick={() => onTabChange('active')}
          className="flex items-center gap-3 text-left cursor-pointer group"
        >
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-400/20 to-indigo-500/20 border border-amber-400/30 group-hover:border-amber-400/60 transition">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-tight">
              LeyLine
            </h1>
            <p className="text-[11px] text-slate-400">Genshin Build &amp; Resin Planlayıcı</p>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 bg-slate-900/90 border border-slate-800 p-1 rounded-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                {item.id === 'active' && buildingCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                      isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-amber-400/15 text-amber-300'
                    }`}
                  >
                    {buildingCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onTabChange('planner')}
            title="Resin ve Mora planlayıcıya git"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold hover:bg-sky-500/15 transition cursor-pointer"
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>
              {currentResin} / {maxResin}
            </span>
          </button>

          <button
            onClick={onAddCharacter}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Karakter Ekle</span>
            <span className="sm:hidden">Ekle</span>
          </button>
        </div>
      </div>

      {/* Mobil Sekme Çubuğu */}
      <nav className="md:hidden flex items-center gap-1 px-3 pb-2.5 overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                isActive
                  ? 'bg-amber-400 text-slate-950 font-semibold'
                  : 'bg-slate-900 text-slate-300 border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
              {item.id === 'active' && buildingCount > 0 && (
                <span className="text-[10px] font-bold">({buildingCount})</span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}