import {
  ArrowLeft,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Coins,
  Compass,
  Droplets,
  Layers,
  Minus,
  Pencil,
  Plus,
  Shield,
  Skull,
  Star,
  Sword,
  Trash2,
} from 'lucide-react';
import type { BuildStatus, ICharacter, OwnershipStatus } from '../Interfaces/ICharacter';
import { recommendedTeams } from '../Data/teamsData';
import {
  calculateBuildProgress,
  calculateEstimatedResin,
  calculateRemainingMora,
  calculateStatProgress,
  formatFarmDaysTr,
  formatMora,
  getNextPriorityStep,
  isDomainOpenToday,
} from '../Utils/buildCalculator';
import { elementStyles } from '../Utils/elementStyles';
import { NumericInput } from '../Components/NumericInput';

interface CharacterDetailPageProps {
  character: ICharacter;
  allCharacters: ICharacter[];
  onBack: () => void;
  onEdit: (character: ICharacter) => void;
  onDelete: (id: string) => void;
  onUpdateCharacter: (updated: ICharacter) => void;
  onOpenDetail: (id: string) => void;
}

const talentLabels: Array<{ key: 'normal' | 'skill' | 'burst'; label: string }> = [
  { key: 'normal', label: 'Normal Attack' },
  { key: 'skill', label: 'Elemental Skill (E)' },
  { key: 'burst', label: 'Elemental Burst (Q)' },
];

export function CharacterDetailPage({
  character,
  allCharacters,
  onBack,
  onEdit,
  onDelete,
  onUpdateCharacter,
  onOpenDetail,
}: CharacterDetailPageProps) {
  const el = elementStyles[character.element];
  const progress = calculateBuildProgress(character);
  const statInfo = calculateStatProgress(character);
  const remainingMora = calculateRemainingMora(character);
  const estimatedResin = calculateEstimatedResin(character);
  const domainOpen = isDomainOpenToday(character.farmDays);
  const nextStep = getNextPriorityStep(character);

  const initials = character.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const relatedTeams = recommendedTeams.filter((team) =>
    team.members.some((m) => m.toLocaleLowerCase('tr-TR') === character.name.toLocaleLowerCase('tr-TR'))
  );

  const setOwnership = (ownership: OwnershipStatus) =>
    onUpdateCharacter({ ...character, ownership });

  const setBuildStatus = (buildStatus: BuildStatus) =>
    onUpdateCharacter({ ...character, buildStatus });

  const changeLevel = (delta: number) => {
    const next = Math.max(1, Math.min(character.targetLevel, character.level + delta));
    onUpdateCharacter({ ...character, level: next });
  };

  const changeWeaponLevel = (delta: number) => {
    const next = Math.max(1, Math.min(character.targetWeaponLevel, character.weaponLevel + delta));
    onUpdateCharacter({ ...character, weaponLevel: next });
  };

  const changeTalent = (key: 'normal' | 'skill' | 'burst', delta: number) => {
    const max = character.targetTalents[key];
    const next = Math.max(1, Math.min(max, character.talents[key] + delta));
    onUpdateCharacter({
      ...character,
      talents: { ...character.talents, [key]: next },
    });
  };

  const updateBenchmarkCurrent = (benchmarkId: string, value: number) => {
    onUpdateCharacter({
      ...character,
      statBenchmarks: character.statBenchmarks.map((s) =>
        s.id === benchmarkId ? { ...s, current: Math.max(0, value || 0) } : s
      ),
    });
  };

  return (
    <div className="space-y-6">
      {/* Üst Aksiyon Barı */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Geri Dön</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(character)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400/50 text-xs font-semibold text-amber-300 cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Düzenle</span>
          </button>
          <button
            onClick={() => onDelete(character.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 hover:bg-rose-500/20 text-xs font-semibold text-rose-300 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Sil</span>
          </button>
        </div>
      </div>

      {/* Hero Kartı */}
      <section className={`rounded-3xl bg-slate-900 border p-6 space-y-5 ${el.border}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            {character.imageUrl ? (
              <img
                src={character.imageUrl}
                alt={character.name}
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border shrink-0 ${el.border}`}
              />
            ) : (
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border flex items-center justify-center font-extrabold text-xl shrink-0 ${el.avatarBg}`}
              >
                {initials}
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-extrabold text-white">{character.name}</h2>
                <span
                  className={`inline-flex items-center text-xs font-bold ${
                    character.rarity === 5 ? 'text-amber-400' : 'text-purple-400'
                  }`}
                >
                  {character.rarity}
                  <Star className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-lg border ${el.badge}`}>
                  {el.labelTr}
                </span>
              </div>
              <p className="text-sm text-slate-300">
                {character.role} • <span className="text-slate-400">{character.weaponType}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <select
              value={character.ownership}
              onChange={(e) => setOwnership(e.target.value as OwnershipStatus)}
              className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-white focus:outline-none focus:border-amber-400"
            >
              <option value="owned">Durum: Sahibim</option>
              <option value="wishlist">Durum: Hedefim (Wishlist)</option>
              <option value="unowned">Durum: Henüz Yok</option>
            </select>

            <select
              value={character.buildStatus}
              onChange={(e) => setBuildStatus(e.target.value as BuildStatus)}
              className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-white focus:outline-none focus:border-amber-400"
            >
              <option value="building">Build: Aktif Buildleniyor</option>
              <option value="built">Build: Tamamlandı</option>
              <option value="none">Build: Listede Değil</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300 font-medium">Genel Build Tamamlanma Oranı</span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                <Coins className="w-3.5 h-3.5" />
                {formatMora(remainingMora)} Mora
              </span>
              <span className="inline-flex items-center gap-1 text-sky-300 font-semibold">
                <Droplets className="w-3.5 h-3.5" />~{estimatedResin} Resin
              </span>
              <span className="text-white font-bold text-sm">%{progress}</span>
            </div>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                character.buildStatus === 'built' ? 'bg-emerald-400' : el.bar
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs px-4 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-200">
          <Compass className="w-4 h-4 text-indigo-400 shrink-0" />
          <span>
            <strong className="text-white">Sıradaki Optimal Adım:</strong> {nextStep}
          </span>
        </div>
      </section>

      {/* Ana İçerik Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Minimum Kullanılabilir Stat Hedefleri */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-white">
                Minimum Kullanılabilir Stat Hedefleri
              </h3>
              <p className="text-xs text-slate-400">
                Mevcut değerlerini kutulara girerek anlık ilerlemeni takip et.
              </p>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-lg border shrink-0 ${
                statInfo.metCount === statInfo.totalCount
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                  : 'bg-amber-500/15 text-amber-300 border-amber-500/35'
              }`}
            >
              {statInfo.metCount}/{statInfo.totalCount} Tamam
            </span>
          </div>

          <div className="space-y-3.5">
            {character.statBenchmarks.map((stat) => {
              const pct = Math.min(100, Math.round((stat.current / Math.max(1, stat.target)) * 100));
              const isMet = stat.current >= stat.target;
              return (
                <div
                  key={stat.id}
                  className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {isMet && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                      <span className="text-sm font-semibold text-white truncate">{stat.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <NumericInput
                        value={stat.current}
                        min={0}
                        onCommit={(val) => updateBenchmarkCurrent(stat.id, val)}
                        className="w-24 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-right text-sm font-bold text-white focus:outline-none focus:border-amber-400"
/>
                      <span className="text-xs text-slate-400 font-medium">
                        / {stat.target}
                        {stat.unit}
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isMet ? 'bg-emerald-400' : el.bar
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}

            {character.statBenchmarks.length === 0 && (
              <p className="text-xs text-slate-400">
                Henüz stat hedefi eklenmemiş. Sağ üstten <strong>Düzenle</strong> ile ekleyebilirsin.
              </p>
            )}
          </div>
        </section>

        {/* Seviye, Silah & Talent Kontrolleri */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
          <h3 className="text-base font-bold text-white">Seviye &amp; Talent İlerlemesi</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 space-y-2">
              <p className="text-xs text-slate-400">Karakter Seviyesi</p>
              <p className="text-xl font-bold text-white">
                {character.level}
                <span className="text-sm text-slate-500 font-normal"> / {character.targetLevel}</span>
              </p>
              <div className="flex items-center gap-1.5">
                {[-5, -1, 1, 5].map((d) => (
                  <button
                    key={d}
                    onClick={() => changeLevel(d)}
                    className="flex-1 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-400/50 text-xs font-semibold text-slate-200 cursor-pointer"
                  >
                    {d > 0 ? `+${d}` : d}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 space-y-2">
              <p className="text-xs text-slate-400 truncate" title={character.weaponName}>
                Silah: <span className="text-slate-200">{character.weaponName}</span>
              </p>
              <p className="text-xl font-bold text-white">
                {character.weaponLevel}
                <span className="text-sm text-slate-500 font-normal">
                  {' '}
                  / {character.targetWeaponLevel}
                </span>
              </p>
              <div className="flex items-center gap-1.5">
                {[-5, -1, 1, 5].map((d) => (
                  <button
                    key={d}
                    onClick={() => changeWeaponLevel(d)}
                    className="flex-1 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-400/50 text-xs font-semibold text-slate-200 cursor-pointer"
                  >
                    {d > 0 ? `+${d}` : d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {talentLabels.map(({ key, label }) => {
              const current = character.talents[key];
              const target = character.targetTalents[key];
              const done = current >= target;
              return (
                <div
                  key={key}
                  className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{label}</p>
                    <p className={`text-xs ${done ? 'text-emerald-400 font-semibold' : 'text-slate-400'}`}>
                      Seviye {current} / {target} {done ? '• Hedefe ulaşıldı' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => changeTalent(key, -1)}
                      disabled={current <= 1}
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 text-slate-200 disabled:opacity-35 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => changeTalent(key, 1)}
                      disabled={done}
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-400/60 text-emerald-300 disabled:opacity-35 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Artifact Önerisi */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Önerilen Artifact Seti &amp; Statlar</h3>
          </div>

          <div className="rounded-xl bg-slate-950 border border-amber-400/25 px-4 py-3">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Ana Set</p>
            <p className="text-sm font-bold text-amber-300 mt-0.5">{character.artifactRec.setName}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
              <p className="text-[11px] text-slate-500">Sands (Kum Saati)</p>
              <p className="text-sm font-semibold text-white mt-0.5">{character.artifactRec.sands}</p>
            </div>
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
              <p className="text-[11px] text-slate-500">Goblet (Kadeh)</p>
              <p className="text-sm font-semibold text-white mt-0.5">{character.artifactRec.goblet}</p>
            </div>
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
              <p className="text-[11px] text-slate-500">Circlet (Taç)</p>
              <p className="text-sm font-semibold text-white mt-0.5">
                {character.artifactRec.circlet}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-400 mb-2">Alt Stat Önceliği</p>
            <div className="flex flex-wrap gap-2">
              {character.artifactRec.subStats.map((sub, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium"
                >
                  {i + 1}. {sub}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Önerilen Silahlar & Materyaller */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Sword className="w-5 h-5 text-sky-400" />
            <h3 className="text-base font-bold text-white">Önerilen Silahlar &amp; Materyaller</h3>
          </div>

          <div className="space-y-2">
            {character.weaponRecs.map((w, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{w.name}</p>
                  <p className="text-xs text-slate-400">{w.note}</p>
                </div>
                <span
                  className={`inline-flex items-center text-xs font-bold shrink-0 ${
                    w.rarity === 5
                      ? 'text-amber-400'
                      : w.rarity === 4
                      ? 'text-purple-400'
                      : 'text-sky-400'
                  }`}
                >
                  {w.rarity}
                  <Star className="w-3 h-3 fill-current ml-0.5" />
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                Talent Kitabı
              </p>
              <p className="text-sm font-semibold text-white">{character.talentBook}</p>
              <p className={`text-[11px] ${domainOpen ? 'text-emerald-400 font-semibold' : 'text-slate-500'}`}>
                {domainOpen ? (
                  <span className="inline-flex items-center gap-1">
                    <CalendarCheck2 className="w-3 h-3" /> Bugün domain açık!
                  </span>
                ) : (
                  formatFarmDaysTr(character.farmDays)
                )}
              </p>
            </div>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                <Skull className="w-3.5 h-3.5 text-rose-400" />
                Boss Materyali
              </p>
              <p className="text-sm font-semibold text-white">{character.bossMaterial}</p>
              <p className="text-[11px] text-slate-500">40 Resin / kesim</p>
            </div>
          </div>

          {character.notes && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-xs text-amber-100">
              <strong className="text-amber-300">Not:</strong> {character.notes}
            </div>
          )}
        </section>
      </div>

      {/* İlgili Takım Önerileri */}
      {relatedTeams.length > 0 && (
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">
              {character.name} İçin Önerilen Takımlar
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedTeams.map((team) => (
              <div
                key={team.id}
                className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-white">{team.name}</h4>
                  <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 font-medium">
                    {team.archetype}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {team.members.map((memberName) => {
                    const found = allCharacters.find(
                      (c) => c.name.toLocaleLowerCase('tr-TR') === memberName.toLocaleLowerCase('tr-TR')
                    );
                    const owned = found?.ownership === 'owned';
                    const wish = found?.ownership === 'wishlist';
                    return (
                      <button
                        key={memberName}
                        type="button"
                        disabled={!found}
                        onClick={() => found && onOpenDetail(found.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                          owned
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                            : wish
                            ? 'bg-pink-500/15 text-pink-300 border-pink-500/35'
                            : 'bg-slate-900 text-slate-400 border-slate-800'
                        } ${found ? 'hover:brightness-125 cursor-pointer' : 'cursor-default'}`}
                      >
                        {memberName}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-400">{team.rotationTip}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}