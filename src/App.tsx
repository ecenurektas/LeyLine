import { useCallback, useEffect, useMemo, useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import type { ICharacter, OwnershipStatus } from './Interfaces/ICharacter';
import type { IResourceState } from './Interfaces/IResource';
import { fetchAllGenshinCharacters } from './Utils/fetchAllCharacters';
import { defaultResources } from './Utils/buildCalculator';
import { useLocalStorage } from './Hooks/useLocalStorage';
import { Navbar } from './Components/Navbar';
import type { NavTab } from './Components/Navbar';
import { CharacterFormModal } from './Components/CharacterFormModal';
import { ActiveBuildsPage } from './Pages/ActiveBuildsPage';
import { RosterPage } from './Pages/RosterPage';
import { CharacterDetailPage } from './Pages/CharacterDetailPage';
import { TeamsPage } from './Pages/TeamsPage';
import { PlannerPage } from './Pages/PlannerPage';

function App() {
  const [characters, setCharacters] = useLocalStorage<ICharacter[]>(
    'leyline_characters_v2',
    []
  );
  const [resources, setResources] = useLocalStorage<IResourceState>(
    'leyline_resources_v1',
    defaultResources
  );

  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<NavTab>('roster');
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState<ICharacter | null>(null);

  const loadFromApi = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const list = await fetchAllGenshinCharacters();
      setCharacters(list);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Bilinmeyen bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  }, [setCharacters]);

  useEffect(() => {
    if (characters.length === 0) {
      void loadFromApi();
    }
    // Yalnızca yerel liste boşsa ilk açılışta API'den çek
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buildingCount = useMemo(
    () => characters.filter((c) => c.buildStatus === 'building').length,
    [characters]
  );

  const selectedCharacter = useMemo(
    () => characters.find((c) => c.id === selectedCharId) ?? null,
    [characters, selectedCharId]
  );

  const handleTabChange = useCallback((tab: NavTab) => {
    setSelectedCharId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDetail = useCallback((id: string) => {
    setSelectedCharId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenAdd = useCallback(() => {
    setEditingCharacter(null);
    setIsModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback((character: ICharacter) => {
    setEditingCharacter(character);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingCharacter(null);
  }, []);

  const handleSaveCharacter = useCallback(
    (data: Omit<ICharacter, 'id'>, editingId?: string) => {
      if (editingId) {
        setCharacters((prev) =>
          prev.map((c) => (c.id === editingId ? { ...data, id: editingId } : c))
        );
      } else {
        const newChar: ICharacter = { ...data, id: crypto.randomUUID() };
        setCharacters((prev) => [newChar, ...prev]);
        setSelectedCharId(newChar.id);
      }
    },
    [setCharacters]
  );

  const handleUpdateCharacter = useCallback(
    (updated: ICharacter) => {
      setCharacters((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    },
    [setCharacters]
  );

  const handleDeleteCharacter = useCallback(
    (id: string) => {
      const target = characters.find((c) => c.id === id);
      if (!window.confirm(`${target?.name ?? 'Bu karakteri'} listeden silmek istediğine emin misin?`)) {
        return;
      }
      setCharacters((prev) => prev.filter((c) => c.id !== id));
      if (selectedCharId === id) setSelectedCharId(null);
    },
    [characters, selectedCharId, setCharacters]
  );

  const handleChangeOwnership = useCallback(
    (id: string, ownership: OwnershipStatus) => {
      setCharacters((prev) => prev.map((c) => (c.id === id ? { ...c, ownership } : c)));
    },
    [setCharacters]
  );

  const handleToggleBuilding = useCallback(
    (id: string) => {
      setCharacters((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          const nextStatus = c.buildStatus === 'building' ? 'none' : 'building';
          return { ...c, buildStatus: nextStatus };
        })
      );
    },
    [setCharacters]
  );

  const handleToggleBuilt = useCallback(
    (id: string) => {
      setCharacters((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          const nextStatus = c.buildStatus === 'built' ? 'building' : 'built';
          return { ...c, buildStatus: nextStatus };
        })
      );
    },
    [setCharacters]
  );

  const handleQuickLevelUp = useCallback(
    (id: string, amount: number) => {
      setCharacters((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, level: Math.min(c.targetLevel, Math.max(1, c.level + amount)) } : c
        )
      );
    },
    [setCharacters]
  );

  const handleQuickWeaponUp = useCallback(
    (id: string, amount: number) => {
      setCharacters((prev) =>
        prev.map((c) =>
          c.id === id
            ? {
                ...c,
                weaponLevel: Math.min(c.targetWeaponLevel, Math.max(1, c.weaponLevel + amount)),
              }
            : c
        )
      );
    },
    [setCharacters]
  );

  const handleQuickTalentUp = useCallback(
    (id: string, key: 'normal' | 'skill' | 'burst') => {
      setCharacters((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          const next = Math.min(c.targetTalents[key], c.talents[key] + 1);
          return { ...c, talents: { ...c.talents, [key]: next } };
        })
      );
    },
    [setCharacters]
  );

  const handleResetAllData = useCallback(async () => {
    if (
      !window.confirm(
        'Tüm ilerlemen silinip karakter listesi API üzerinden sıfırdan yüklenecek. Emin misin?'
      )
    ) {
      return;
    }
    setResources(defaultResources);
    setSelectedCharId(null);
    setActiveTab('roster');
    await loadFromApi();
  }, [loadFromApi, setResources]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar
        activeTab={selectedCharacter ? 'detail' : activeTab}
        onTabChange={handleTabChange}
        onAddCharacter={handleOpenAdd}
        buildingCount={buildingCount}
        currentResin={resources.currentResin}
        maxResin={resources.maxResin}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">
        {isLoading && characters.length === 0 ? (
          <section className="rounded-2xl bg-slate-900 border border-slate-800 p-16 text-center flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
            <h2 className="text-base font-bold text-white">Karakterler yükleniyor...</h2>
            <p className="text-xs text-slate-400">
              Genshin Impact karakter listesi API üzerinden alınıyor.
            </p>
          </section>
        ) : loadError && characters.length === 0 ? (
          <section className="rounded-2xl bg-slate-900 border border-rose-500/30 p-12 text-center flex flex-col items-center gap-3">
            <h2 className="text-base font-bold text-rose-300">Bağlantı Hatası</h2>
            <p className="text-xs text-slate-400">{loadError}</p>
            <button
              onClick={() => void loadFromApi()}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-bold text-slate-950 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Tekrar Dene</span>
            </button>
          </section>
        ) : selectedCharacter ? (
          <CharacterDetailPage
            character={selectedCharacter}
            allCharacters={characters}
            onBack={() => setSelectedCharId(null)}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteCharacter}
            onUpdateCharacter={handleUpdateCharacter}
            onOpenDetail={handleOpenDetail}
          />
        ) : activeTab === 'active' ? (
          <ActiveBuildsPage
            characters={characters}
            onOpenDetail={handleOpenDetail}
            onQuickLevelUp={handleQuickLevelUp}
            onQuickWeaponUp={handleQuickWeaponUp}
            onQuickTalentUp={handleQuickTalentUp}
            onToggleBuilt={handleToggleBuilt}
            onGoToRoster={() => handleTabChange('roster')}
          />
        ) : activeTab === 'roster' ? (
          <RosterPage
            characters={characters}
            onOpenDetail={handleOpenDetail}
            onChangeOwnership={handleChangeOwnership}
            onToggleBuilding={handleToggleBuilding}
            onAddCharacter={handleOpenAdd}
          />
        ) : activeTab === 'teams' ? (
          <TeamsPage characters={characters} onOpenDetail={handleOpenDetail} />
        ) : (
          <PlannerPage
            characters={characters}
            resources={resources}
            onChangeResources={setResources}
            onOpenDetail={handleOpenDetail}
            onResetAllData={() => void handleResetAllData()}
          />
        )}
      </main>

      <footer className="border-t border-slate-900 py-4 text-center text-xs text-slate-500">
        Leyline • Tüm veriler tarayıcında (LocalStorage) güvenle saklanır.
      </footer>

      <CharacterFormModal
        isOpen={isModalOpen}
        editingCharacter={editingCharacter}
        onClose={handleCloseModal}
        onSave={handleSaveCharacter}
      />
    </div>
  );
}

export default App;