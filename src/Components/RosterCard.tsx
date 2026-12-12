import { ArrowUpRight, Check, CheckCircle2, Hammer, Heart, Star } from 'lucide-react';
import type { ICharacter, OwnershipStatus } from '../Interfaces/ICharacter';
import { formatFarmDaysTr } from '../Utils/buildCalculator';
import { elementStyles } from '../Utils/elementStyles';

interface RosterCardProps {
  character: ICharacter;
  onOpenDetail: (id: string) => void;
  onChangeOwnership: (id: string, status: OwnershipStatus) => void;
  onToggleBuilding: (id: string) => void;
}

const ownershipButtons: Array<{
  value: OwnershipStatus;
  label: string;
  activeClass: string;
}> = [
  {
    value: 'owned',
    label: 'Sahibim',
    activeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  },
  {
    value: 'wishlist',
    label: 'Hedefim',
    activeClass: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
  },
  {
    value: 'unowned',
    label: 'Yok',
    activeClass: 'bg-slate-700 text-slate-200 border-slate-600',
  },
];

export function RosterCard({
  character,
  onOpenDetail,
  onChangeOwnership,
  onToggleBuilding,
}: RosterCardProps) {
  const el = elementStyles[character.element];
  const isUnowned = character.ownership === 'unowned';

  const initials = character.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article
      className={`rounded-2xl bg-slate-900 border p-4 flex flex-col justify-between gap-4 transition ${
        isUnowned ? 'border-slate-800/80 opacity-80 hover:opacity-100' : el.border
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {character.imageUrl ? (
              <img
                src={character.imageUrl}
                alt={character.name}
                className={`w-11 h-11 rounded-xl object-cover border shrink-0 ${el.border}`}
              />
            ) : (
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center font-bold text-sm shrink-0 ${el.avatarBg}`}
              >
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <button
                onClick={() => onOpenDetail(character.id)}
                className="text-sm font-bold text-white hover:text-amber-300 transition truncate block text-left cursor-pointer"
              >
                {character.name}
              </button>
              <div className="flex items-center gap-2 mt-0.5">
                <span
                  className={`inline-flex items-center text-[10px] font-bold ${
                    character.rarity === 5 ? 'text-amber-400' : 'text-purple-400'
                  }`}
                >
                  {character.rarity}
                  <Star className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span className="text-[11px] text-slate-400">{character.weaponType}</span>
              </div>
            </div>
          </div>

          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border shrink-0 ${el.badge}`}>
            {character.element}
          </span>
        </div>

        <div className="text-xs text-slate-400 space-y-1">
          <p className="text-slate-300 font-medium truncate">{character.role}</p>
          <p className="truncate text-[11px]">Set: {character.artifactRec.setName}</p>
          <p className="text-[11px]">
            Kitap: <span className="text-slate-300">{character.talentBook}</span> (
            {formatFarmDaysTr(character.farmDays)})
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {/* Sahiplik Seçimi */}
        <div className="grid grid-cols-3 gap-1.5">
          {ownershipButtons.map((btn) => {
            const isActive = character.ownership === btn.value;
            return (
              <button
                key={btn.value}
                onClick={() => onChangeOwnership(character.id, btn.value)}
                className={`inline-flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-medium border transition cursor-pointer ${
                  isActive
                    ? btn.activeClass
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {isActive && btn.value === 'owned' && <Check className="w-3 h-3" />}
                {isActive && btn.value === 'wishlist' && <Heart className="w-3 h-3 fill-current" />}
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Alt Butonlar */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleBuilding(character.id)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              character.buildStatus === 'building'
                ? 'bg-amber-400/15 text-amber-300 border-amber-400/40 hover:bg-amber-400/25'
                : character.buildStatus === 'built'
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35 hover:bg-emerald-500/25'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-400/40 hover:text-amber-200'
            }`}
          >
            {character.buildStatus === 'built' ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Build Tamam</span>
              </>
            ) : character.buildStatus === 'building' ? (
              <>
                <Hammer className="w-3.5 h-3.5" />
                <span>Build Listesinde</span>
              </>
            ) : (
              <>
                <Hammer className="w-3.5 h-3.5" />
                <span>{character.ownership === 'wishlist' ? 'Pre-Farm Ekle' : 'Buildle'}</span>
              </>
            )}
          </button>

          <button
            onClick={() => onOpenDetail(character.id)}
            title="Minimum statlar ve build detayları"
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-medium inline-flex items-center gap-1 transition cursor-pointer"
          >
            <span>Detay</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}