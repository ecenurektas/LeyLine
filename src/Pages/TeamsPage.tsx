import { useMemo, useState } from 'react';
import { Check, Heart, Shield, Sparkles } from 'lucide-react';
import type { ICharacter } from '../Interfaces/ICharacter';
import { recommendedTeams } from '../Data/teamsData';
import { elementStyles } from '../Utils/elementStyles';

interface TeamsPageProps {
  characters: ICharacter[];
  onOpenDetail: (id: string) => void;
}

export function TeamsPage({ characters, onOpenDetail }: TeamsPageProps) {
  const [selectedCharName, setSelectedCharName] = useState<string>('all');
  const [readinessFilter, setReadinessFilter] = useState<'all' | 'ready' | 'almost'>('all');

  const evaluatedTeams = useMemo(() => {
    return recommendedTeams
      .map((team) => {
        const members = team.members.map((name) => {
          const found = characters.find(
            (c) => c.name.toLocaleLowerCase('tr-TR') === name.toLocaleLowerCase('tr-TR')
          );
          return { name, character: found };
        });
        const ownedCount = members.filter((m) => m.character?.ownership === 'owned').length;
        const wishlistCount = members.filter((m) => m.character?.ownership === 'wishlist').length;
        return { team, members, ownedCount, wishlistCount };
      })
      .sort((a, b) => b.ownedCount - a.ownedCount || b.wishlistCount - a.wishlistCount);
  }, [characters]);

  const filtered = useMemo(() => {
    return evaluatedTeams.filter(({ team, ownedCount }) => {
      const matchChar =
        selectedCharName === 'all' ||
        team.members.some(
          (m) => m.toLocaleLowerCase('tr-TR') === selectedCharName.toLocaleLowerCase('tr-TR')
        );
      const matchReady =
        readinessFilter === 'all' ||
        (readinessFilter === 'ready' && ownedCount === 4) ||
        (readinessFilter === 'almost' && ownedCount >= 3);
      return matchChar && matchReady;
    });
  }, [evaluatedTeams, selectedCharName, readinessFilter]);

  const sortedCharNames = useMemo(
    () => [...characters].sort((a, b) => a.name.localeCompare(b.name, 'tr-TR')).map((c) => c.name),
    [characters]
  );

  return (
    <div className="space-y-6">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Takım Önerileri</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Takımlar sahip olduğun karakter sayısına göre otomatik sıralanır. Üyeye tıklayıp build
            detayını açabilirsin.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
            <Check className="w-3 h-3" /> Sahibim
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-pink-500/15 text-pink-300 border border-pink-500/35">
            <Heart className="w-3 h-3 fill-current" /> Hedefim
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-400 border border-slate-800">
            Henüz Yok
          </span>
        </div>
      </section>

      {/* Filtreler */}
      <section className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col sm:flex-row gap-3">
        <select
          value={selectedCharName}
          onChange={(e) => setSelectedCharName(e.target.value)}
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-400"
        >
          <option value="all">Tüm Karakterler</option>
          {sortedCharNames.map((name) => (
            <option key={name} value={name}>
              {name} içeren takımlar
            </option>
          ))}
        </select>

        <div className="inline-flex bg-slate-950 border border-slate-800 p-1 rounded-xl self-start">
          {[
            { id: 'all', label: 'Tümü' },
            { id: 'ready', label: 'Hazır (4/4)' },
            { id: 'almost', label: '3+ Sahibim' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setReadinessFilter(tab.id as 'all' | 'ready' | 'almost')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                readinessFilter === tab.id
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Takım Kartları */}
      {filtered.length > 0 ? (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(({ team, members, ownedCount }) => {
            const isReady = ownedCount === 4;
            return (
              <article
                key={team.id}
                className={`rounded-2xl bg-slate-900 border p-5 flex flex-col justify-between gap-4 ${
                  isReady ? 'border-emerald-500/45 shadow-lg shadow-emerald-500/5' : 'border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-white">{team.name}</h3>
                      <p className="text-xs text-amber-300 font-medium mt-0.5">{team.archetype}</p>
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg border shrink-0 ${
                        isReady
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                          : ownedCount === 3
                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      {ownedCount}/4 {isReady ? 'Kurulabilir' : 'Sahip'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">{team.description}</p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {members.map(({ name, character }) => {
                      const el = character ? elementStyles[character.element] : null;
                      const ownership = character?.ownership ?? 'unowned';
                      return (
                        <button
                          key={name}
                          type="button"
                          disabled={!character}
                          onClick={() => character && onOpenDetail(character.id)}
                          className={`rounded-xl p-2.5 border text-left transition ${
                            ownership === 'owned'
                              ? 'bg-emerald-500/10 border-emerald-500/35 hover:bg-emerald-500/20'
                              : ownership === 'wishlist'
                              ? 'bg-pink-500/10 border-pink-500/35 hover:bg-pink-500/20'
                              : 'bg-slate-950 border-slate-800 opacity-65 hover:opacity-100'
                          } ${character ? 'cursor-pointer' : 'cursor-default'}`}
                        >
                          <p className="text-xs font-bold text-white truncate">{name}</p>
                          <p className={`text-[10px] mt-0.5 ${el ? el.text : 'text-slate-500'}`}>
                            {character ? character.element : 'Katalogda yok'}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-950 border border-slate-800/90 px-3.5 py-2.5 flex items-start gap-2 text-xs text-slate-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-100">Rotasyon:</strong> {team.rotationTip}
                  </span>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center flex flex-col items-center gap-3">
          <Shield className="w-10 h-10 text-slate-500" />
          <h3 className="text-base font-bold text-white">Bu filtreye uygun takım bulunamadı</h3>
          <button
            onClick={() => {
              setSelectedCharName('all');
              setReadinessFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
          >
            Filtreleri Temizle
          </button>
        </section>
      )}
    </div>
  );
}