import { useMemo } from 'react';
import {
  ArrowUpRight,
  CalendarCheck2,
  Coins,
  Compass,
  Droplets,
  RotateCcw,
} from 'lucide-react';
import type { ICharacter } from '../Interfaces/ICharacter';
import type { IResourceState } from '../Interfaces/IResource';
import {
  calculateEstimatedResin,
  calculateRemainingMora,
  formatMora,
  getNextPriorityStep,
  getTodayFarmInfo,
  getTotalEffectiveResin,
  isDomainOpenToday,
} from '../Utils/buildCalculator';
import { elementStyles } from '../Utils/elementStyles';
import { ResourceWidget } from '../Components/ResourceWidget';

interface PlannerPageProps {
  characters: ICharacter[];
  resources: IResourceState;
  onChangeResources: (next: IResourceState) => void;
  onOpenDetail: (id: string) => void;
  onResetAllData: () => void;
}

const optimalSteps = [
  {
    step: '1',
    title: 'Silah Seviyesi (90/90)',
    desc: 'En düşük Resin maliyetiyle en garantili Base ATK ve alt stat artışını verir.',
  },
  {
    step: '2',
    title: 'Karakter Ascension & Seviye',
    desc: 'DPS ve Support için 80/90; HP/DEF/EM/Swirl/Hyperbloom ölçeklenenler için 90/90 hedefle.',
  },
  {
    step: '3',
    title: 'Öncelikli Talentler (8–10)',
    desc: 'RNG içermez; yalnızca karakterin hasar/buff sağlayan ana yeteneklerini yükselt.',
  },
  {
    step: '4',
    title: 'Artifact Domainleri',
    desc: 'En yüksek şans faktörüne sahiptir. İlk üç adım bittikten sonra minimum stat hedefleri için farmla.',
  },
];

export function PlannerPage({
  characters,
  resources,
  onChangeResources,
  onOpenDetail,
  onResetAllData,
}: PlannerPageProps) {
  const { dayNameTr } = getTodayFarmInfo();

  const plan = useMemo(() => {
    const building = characters.filter((c) => c.buildStatus === 'building');
    const openToday = building.filter((c) => isDomainOpenToday(c.farmDays));
    const totalMoraNeeded = building.reduce((acc, c) => acc + calculateRemainingMora(c), 0);
    const totalResinNeeded = building.reduce((acc, c) => acc + calculateEstimatedResin(c), 0);
    const moraDeficit = Math.max(0, totalMoraNeeded - resources.currentMora);
    const leyLinesNeeded = Math.ceil(moraDeficit / 60000);
    const effectiveResin = getTotalEffectiveResin(resources);
    const resinDays = Math.ceil(Math.max(0, totalResinNeeded - effectiveResin) / 180);

    return {
      buildingCount: building.length,
      openToday,
      totalMoraNeeded,
      totalResinNeeded,
      moraDeficit,
      leyLinesNeeded,
      effectiveResin,
      resinDays,
    };
  }, [characters, resources]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Resin &amp; Mora Planlayıcı</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Bugün <strong className="text-amber-300">{dayNameTr}</strong>. Kaynaklarını aktif build
            hedeflerinle karşılaştır ve israf etmeden harca.
          </p>
        </div>

        <button
          onClick={onResetAllData}
          className="inline-flex items-center gap-1.5 self-start px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-rose-500/40 text-xs font-medium text-slate-400 hover:text-rose-300 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Örnek Verileri Sıfırla</span>
        </button>
      </div>

      {/* Kaynak Widget'ı */}
      <ResourceWidget resources={resources} onChange={onChangeResources} />

      {/* Açık Hesabı */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
            <Coins className="w-4 h-4" />
            Mora Dengesi ({plan.buildingCount} Aktif Build)
          </p>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm text-slate-400">Toplam İhtiyaç:</span>
            <span className="text-lg font-bold text-white">{formatMora(plan.totalMoraNeeded)}</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm text-slate-400">Eksik Mora:</span>
            <span
              className={`text-lg font-bold ${
                plan.moraDeficit === 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {plan.moraDeficit === 0 ? 'Yeterli!' : formatMora(plan.moraDeficit)}
            </span>
          </div>
          {plan.moraDeficit > 0 && (
            <p className="text-xs text-slate-400 pt-1 border-t border-slate-800">
              Yaklaşık <strong className="text-white">{plan.leyLinesNeeded} Altın Ley Line</strong>{' '}
              ({plan.leyLinesNeeded * 20} Resin) gerekiyor.
            </p>
          )}
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300">
            <Droplets className="w-4 h-4" />
            Resin Tahmini (Günlük 180 Resin)
          </p>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm text-slate-400">Elindeki Toplam Efektif Resin:</span>
            <span className="text-lg font-bold text-white">{plan.effectiveResin}</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm text-slate-400">Tahmini Kalan İhtiyaç:</span>
            <span className="text-lg font-bold text-sky-300">~{plan.totalResinNeeded}</span>
          </div>
          <p className="text-xs text-slate-400 pt-1 border-t border-slate-800">
            {plan.resinDays === 0 ? (
              <span className="text-emerald-400 font-semibold">
                Elindeki Resin aktif hedefleri tamamlamaya yetiyor!
              </span>
            ) : (
              <>
                Fragile/Condensed sonrası tahmini{' '}
                <strong className="text-white">~{plan.resinDays} gün</strong> doğal yenilenme.
              </>
            )}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bugünün Domain Listesi */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="inline-flex items-center gap-2 text-base font-bold text-white">
              <CalendarCheck2 className="w-5 h-5 text-emerald-400" />
              Bugün Farmlanabilecekler ({dayNameTr})
            </h3>
            <span className="text-xs font-semibold text-emerald-300">
              {plan.openToday.length} karakter
            </span>
          </div>

          {plan.openToday.length > 0 ? (
            <div className="space-y-2.5">
              {plan.openToday.map((char) => {
                const el = elementStyles[char.element];
                return (
                  <div
                    key={char.id}
                    className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white truncate">{char.name}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-md border ${el.badge}`}>
                          {char.talentBook}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 truncate">
                        {getNextPriorityStep(char)}
                      </p>
                    </div>
                    <button
                      onClick={() => onOpenDetail(char.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-xs font-semibold text-slate-200 shrink-0 transition cursor-pointer"
                    >
                      <span>Aç</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400 rounded-xl bg-slate-950 border border-slate-800 p-4">
              Bugün talent domain&apos;i açık aktif karakterin yok. Resin&apos;ini{' '}
              <strong className="text-slate-200">
                Boss materyali, Altın/EXP Ley Line veya Artifact
              </strong>{' '}
              için kullanabilirsin.
            </p>
          )}
        </section>

        {/* Optimal Harcama Sırası */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
          <h3 className="inline-flex items-center gap-2 text-base font-bold text-white">
            <Compass className="w-5 h-5 text-amber-400" />
            Optimal Resin Harcama Sırası
          </h3>

          <div className="space-y-2.5">
            {optimalSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-lg bg-amber-400/15 border border-amber-400/35 text-amber-300 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}