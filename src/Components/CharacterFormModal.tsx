import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import type {
  BuildStatus,
  ElementType,
  FarmDayGroup,
  ICharacter,
  IStatBenchmark,
  IWeaponRec,
  OwnershipStatus,
  WeaponType,
} from '../Interfaces/ICharacter';
import { ALL_ELEMENTS } from '../Utils/elementStyles';
import { NumericInput } from './NumericInput';

interface CharacterFormModalProps {
  isOpen: boolean;
  editingCharacter: ICharacter | null;
  onClose: () => void;
  onSave: (data: Omit<ICharacter, 'id'>, editingId?: string) => void;
}

const WEAPON_TYPES: WeaponType[] = ['Sword', 'Claymore', 'Polearm', 'Bow', 'Catalyst'];
const FARM_DAYS: Array<{ value: FarmDayGroup; label: string }> = [
  { value: 'Mon/Thu', label: 'Pazartesi / Perşembe / Pazar' },
  { value: 'Tue/Fri', label: 'Salı / Cuma / Pazar' },
  { value: 'Wed/Sat', label: 'Çarşamba / Cumartesi / Pazar' },
];

const defaultBenchmarks = (): IStatBenchmark[] => [
  { id: crypto.randomUUID(), label: 'Enerji Yenileme (ER)', current: 100, target: 160, unit: '%' },
  { id: crypto.randomUUID(), label: 'Crit Rate', current: 5, target: 65, unit: '%' },
  { id: crypto.randomUUID(), label: 'Crit DMG', current: 50, target: 130, unit: '%' },
];

const defaultWeapons = (): IWeaponRec[] => [
  { name: '', rarity: 4, note: 'Önerilen 4★ / F2P' },
];

export function CharacterFormModal({
  isOpen,
  editingCharacter,
  onClose,
  onSave,
}: CharacterFormModalProps) {
  const [name, setName] = useState('');
  const [element, setElement] = useState<ElementType>('Pyro');
  const [weaponType, setWeaponType] = useState<WeaponType>('Sword');
  const [rarity, setRarity] = useState<4 | 5>(5);
  const [role, setRole] = useState('Main DPS');
  const [ownership, setOwnership] = useState<OwnershipStatus>('owned');
  const [buildStatus, setBuildStatus] = useState<BuildStatus>('building');
  const [imageUrl, setImageUrl] = useState('');

  const [level, setLevel] = useState(1);
  const [targetLevel, setTargetLevel] = useState(90);
  const [weaponName, setWeaponName] = useState('');
  const [weaponLevel, setWeaponLevel] = useState(1);
  const [targetWeaponLevel, setTargetWeaponLevel] = useState(90);

  const [tNormal, setTNormal] = useState(1);
  const [tSkill, setTSkill] = useState(1);
  const [tBurst, setTBurst] = useState(1);
  const [targetNormal, setTargetNormal] = useState(8);
  const [targetSkill, setTargetSkill] = useState(8);
  const [targetBurst, setTargetBurst] = useState(8);

  const [farmDays, setFarmDays] = useState<FarmDayGroup>('Mon/Thu');
  const [talentBook, setTalentBook] = useState('');
  const [bossMaterial, setBossMaterial] = useState('');

  const [artifactSetName, setArtifactSetName] = useState('');
  const [sands, setSands] = useState('ATK% / ER%');
  const [goblet, setGoblet] = useState('Elemental DMG%');
  const [circlet, setCirclet] = useState('Crit Rate / Crit DMG');
  const [subStatsText, setSubStatsText] = useState('Crit Rate, Crit DMG, ATK%, ER%');

  const [statBenchmarks, setStatBenchmarks] = useState<IStatBenchmark[]>(defaultBenchmarks);
  const [weaponRecs, setWeaponRecs] = useState<IWeaponRec[]>(defaultWeapons);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingCharacter) {
      setName(editingCharacter.name);
      setElement(editingCharacter.element);
      setWeaponType(editingCharacter.weaponType);
      setRarity(editingCharacter.rarity);
      setRole(editingCharacter.role);
      setOwnership(editingCharacter.ownership);
      setBuildStatus(editingCharacter.buildStatus);
      setImageUrl(editingCharacter.imageUrl ?? '');
      setLevel(editingCharacter.level);
      setTargetLevel(editingCharacter.targetLevel);
      setWeaponName(editingCharacter.weaponName);
      setWeaponLevel(editingCharacter.weaponLevel);
      setTargetWeaponLevel(editingCharacter.targetWeaponLevel);
      setTNormal(editingCharacter.talents.normal);
      setTSkill(editingCharacter.talents.skill);
      setTBurst(editingCharacter.talents.burst);
      setTargetNormal(editingCharacter.targetTalents.normal);
      setTargetSkill(editingCharacter.targetTalents.skill);
      setTargetBurst(editingCharacter.targetTalents.burst);
      setFarmDays(editingCharacter.farmDays);
      setTalentBook(editingCharacter.talentBook);
      setBossMaterial(editingCharacter.bossMaterial);
      setArtifactSetName(editingCharacter.artifactRec.setName);
      setSands(editingCharacter.artifactRec.sands);
      setGoblet(editingCharacter.artifactRec.goblet);
      setCirclet(editingCharacter.artifactRec.circlet);
      setSubStatsText(editingCharacter.artifactRec.subStats.join(', '));
      setStatBenchmarks(
        editingCharacter.statBenchmarks.length > 0
          ? editingCharacter.statBenchmarks.map((s) => ({ ...s }))
          : defaultBenchmarks()
      );
      setWeaponRecs(
        editingCharacter.weaponRecs.length > 0
          ? editingCharacter.weaponRecs.map((w) => ({ ...w }))
          : defaultWeapons()
      );
      setNotes(editingCharacter.notes ?? '');
    } else {
      setName('');
      setElement('Pyro');
      setWeaponType('Sword');
      setRarity(5);
      setRole('Main DPS');
      setOwnership('owned');
      setBuildStatus('building');
      setImageUrl('');
      setLevel(1);
      setTargetLevel(90);
      setWeaponName('');
      setWeaponLevel(1);
      setTargetWeaponLevel(90);
      setTNormal(1);
      setTSkill(1);
      setTBurst(1);
      setTargetNormal(8);
      setTargetSkill(8);
      setTargetBurst(8);
      setFarmDays('Mon/Thu');
      setTalentBook('');
      setBossMaterial('');
      setArtifactSetName('');
      setSands('ATK% / ER%');
      setGoblet('Elemental DMG%');
      setCirclet('Crit Rate / Crit DMG');
      setSubStatsText('Crit Rate, Crit DMG, ATK%, ER%');
      setStatBenchmarks(defaultBenchmarks());
      setWeaponRecs(defaultWeapons());
      setNotes('');
    }
  }, [editingCharacter, isOpen]);

  if (!isOpen) return null;

  const handleBenchmarkChange = (
    id: string,
    field: keyof Omit<IStatBenchmark, 'id'>,
    value: string | number
  ) => {
    setStatBenchmarks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleWeaponRecChange = (
    index: number,
    field: keyof IWeaponRec,
    value: string | number
  ) => {
    setWeaponRecs((prev) =>
      prev.map((w, i) => (i === index ? { ...w, [field]: value } : w))
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const clamp = (val: number, min: number, max: number) =>
      Math.max(min, Math.min(max, val || min));

    const safeTargetLvl = clamp(targetLevel, 1, 90);
    const safeLvl = clamp(level, 1, safeTargetLvl);
    const safeTargetWep = clamp(targetWeaponLevel, 1, 90);
    const safeWep = clamp(weaponLevel, 1, safeTargetWep);

    const safeTargetNormal = clamp(targetNormal, 1, 10);
    const safeTargetSkill = clamp(targetSkill, 1, 10);
    const safeTargetBurst = clamp(targetBurst, 1, 10);

    const cleanBenchmarks = statBenchmarks
      .filter((s) => s.label.trim() !== '')
      .map((s) => ({
        ...s,
        label: s.label.trim(),
        current: Math.max(0, Number(s.current) || 0),
        target: Math.max(1, Number(s.target) || 1),
      }));

    const cleanWeapons = weaponRecs
      .filter((w) => w.name.trim() !== '')
      .map((w) => ({
        ...w,
        name: w.name.trim(),
        note: w.note.trim() || 'Önerilen',
      }));

    const subStats = subStatsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave(
      {
        name: trimmedName,
        element,
        weaponType,
        rarity,
        role: role.trim() || 'DPS / Support',
        ownership,
        buildStatus,
        level: safeLvl,
        targetLevel: safeTargetLvl,
        talents: {
          normal: clamp(tNormal, 1, safeTargetNormal),
          skill: clamp(tSkill, 1, safeTargetSkill),
          burst: clamp(tBurst, 1, safeTargetBurst),
        },
        targetTalents: {
          normal: safeTargetNormal,
          skill: safeTargetSkill,
          burst: safeTargetBurst,
        },
        weaponName: weaponName.trim() || cleanWeapons[0]?.name || 'Belirtilmedi',
        weaponLevel: safeWep,
        targetWeaponLevel: safeTargetWep,
        farmDays,
        talentBook: talentBook.trim() || 'Belirtilmedi',
        bossMaterial: bossMaterial.trim() || 'Belirtilmedi',
        artifactRec: {
          setName: artifactSetName.trim() || '4pc Önerilen Set',
          sands: sands.trim() || '-',
          goblet: goblet.trim() || '-',
          circlet: circlet.trim() || '-',
          subStats: subStats.length > 0 ? subStats : ['ER%', 'Crit Rate', 'Crit DMG'],
        },
        weaponRecs:
          cleanWeapons.length > 0
            ? cleanWeapons
            : [{ name: weaponName.trim() || 'F2P Silah', rarity: 4, note: 'Genel Öneri' }],
        statBenchmarks: cleanBenchmarks,
        imageUrl: imageUrl.trim() || undefined,
        notes: notes.trim() || undefined,
        isCustom: editingCharacter ? editingCharacter.isCustom : true,
      },
      editingCharacter?.id
    );
    onClose();
  };

  const inputCls =
    'w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">
              {editingCharacter ? `${editingCharacter.name} – Düzenle` : 'Yeni Karakter Ekle'}
            </h2>
            <p className="text-xs text-slate-400">
              Oyundaki herhangi bir karakteri minimum stat hedefleriyle ekle veya güncelle.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto">
          {/* 1. Temel Bilgiler */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              1. Temel Bilgiler
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Karakter Adı *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn: Mavuika, Clorinde, Xiao"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Rol</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Örn: Main DPS / Sub-DPS / Buffer"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Element</label>
                <select
                  value={element}
                  onChange={(e) => setElement(e.target.value as ElementType)}
                  className={inputCls}
                >
                  {ALL_ELEMENTS.map((el) => (
                    <option key={el} value={el}>
                      {el}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Silah Türü</label>
                <select
                  value={weaponType}
                  onChange={(e) => setWeaponType(e.target.value as WeaponType)}
                  className={inputCls}
                >
                  {WEAPON_TYPES.map((wt) => (
                    <option key={wt} value={wt}>
                      {wt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Nadirlik</label>
                <select
                  value={rarity}
                  onChange={(e) => setRarity(Number(e.target.value) as 4 | 5)}
                  className={inputCls}
                >
                  <option value={5}>5★ Karakter</option>
                  <option value={4}>4★ Karakter</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Görsel URL (Opsiyonel)</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Sahiplik Durumu</label>
                <select
                  value={ownership}
                  onChange={(e) => setOwnership(e.target.value as OwnershipStatus)}
                  className={inputCls}
                >
                  <option value="owned">Sahibim</option>
                  <option value="wishlist">Hedefim (Wishlist)</option>
                  <option value="unowned">Henüz Yok</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Build Durumu</label>
                <select
                  value={buildStatus}
                  onChange={(e) => setBuildStatus(e.target.value as BuildStatus)}
                  className={inputCls}
                >
                  <option value="building">Aktif Buildleniyor</option>
                  <option value="built">Tamamlandı</option>
                  <option value="none">Listede Değil</option>
                </select>
              </div>
            </div>
          </div>

          {/* 2. Seviye, Talent ve Farm Bilgileri */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              2. Seviye, Silah &amp; Domain
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Mevcut Lvl</label>
                <NumericInput
                  min={1}
                  max={90}
                  value={level}
                  onCommit={setLevel}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Hedef Lvl</label>
                <NumericInput
                  min={1}
                  max={90}
                  value={targetLevel}
                  onCommit={setTargetLevel}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Silah Lvl</label>
                <NumericInput
                  min={1}
                  max={90}
                  value={weaponLevel}
                  onCommit={setWeaponLevel}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Hedef Silah Lvl</label>
                <NumericInput
                  min={1}
                  max={90}
                  value={targetWeaponLevel}
                  onCommit={setTargetWeaponLevel}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Takılı Silah</label>
                <input
                  type="text"
                  value={weaponName}
                  onChange={(e) => setWeaponName(e.target.value)}
                  placeholder="Örn: Favonius Sword"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Talent Domain Günleri</label>
                <select
                  value={farmDays}
                  onChange={(e) => setFarmDays(e.target.value as FarmDayGroup)}
                  className={inputCls}
                >
                  {FARM_DAYS.map((fd) => (
                    <option key={fd.value} value={fd.value}>
                      {fd.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Talent Kitabı</label>
                <input
                  type="text"
                  value={talentBook}
                  onChange={(e) => setTalentBook(e.target.value)}
                  placeholder="Örn: Resistance, Justice"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Boss Materyali</label>
                <input
                  type="text"
                  value={bossMaterial}
                  onChange={(e) => setBossMaterial(e.target.value)}
                  placeholder="Örn: Everflame Seed"
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">NA</label>
                <NumericInput
                  min={1}
                  max={10}
                  value={tNormal}
                  onCommit={setTNormal}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Hedef NA</label>
                <NumericInput
                  min={1}
                  max={10}
                  value={targetNormal}
                  onCommit={setTargetNormal}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">E</label>
                <NumericInput
                  min={1}
                  max={10}
                  value={tSkill}
                  onCommit={setTSkill}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Hedef E</label>
                <NumericInput
                  min={1}
                  max={10}
                  value={targetSkill}
                  onCommit={setTargetSkill}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Q</label>
                <NumericInput
                  min={1}
                  max={10}
                  value={tBurst}
                  onCommit={setTBurst}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Hedef Q</label>
                <NumericInput
                  min={1}
                  max={10}
                  value={targetBurst}
                  onCommit={setTargetBurst}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {/* 3. Artifact Önerisi */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              3. Artifact Önerisi
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="text-xs text-slate-300 block mb-1">Set Adı</label>
                <input
                  type="text"
                  value={artifactSetName}
                  onChange={(e) => setArtifactSetName(e.target.value)}
                  placeholder="Örn: 4pc Emblem of Severed Fate"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Sands</label>
                <input
                  type="text"
                  value={sands}
                  onChange={(e) => setSands(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Goblet</label>
                <input
                  type="text"
                  value={goblet}
                  onChange={(e) => setGoblet(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Circlet</label>
                <input
                  type="text"
                  value={circlet}
                  onChange={(e) => setCirclet(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Alt Statlar (virgülle)</label>
                <input
                  type="text"
                  value={subStatsText}
                  onChange={(e) => setSubStatsText(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {/* 4. Minimum Stat Hedefleri */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                4. Minimum Kullanılabilir Stat Hedefleri
              </h3>
              <button
                type="button"
                onClick={() =>
                  setStatBenchmarks((prev) => [
                    ...prev,
                    { id: crypto.randomUUID(), label: '', current: 0, target: 100, unit: '%' },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Stat Ekle
              </button>
            </div>

            <div className="space-y-2">
              {statBenchmarks.map((stat) => (
                <div key={stat.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => handleBenchmarkChange(stat.id, 'label', e.target.value)}
                    placeholder="Örn: Enerji Yenileme"
                    className={`${inputCls} col-span-5`}
                  />
                  <NumericInput
                    min={0}
                    value={stat.current}
                    onCommit={(val) => handleBenchmarkChange(stat.id, 'current', val)}
                    placeholder="Mevcut"
                    className={`${inputCls} col-span-2`}
                  />
                  <NumericInput
                    min={1}
                    value={stat.target}
                    onCommit={(val) => handleBenchmarkChange(stat.id, 'target', val)}
                    placeholder="Hedef"
                    className={`${inputCls} col-span-2`}
                  />
                  <select
                    value={stat.unit}
                    onChange={(e) =>
                      handleBenchmarkChange(stat.id, 'unit', e.target.value as '%' | '')
                    }
                    className={`${inputCls} col-span-2`}
                  >
                    <option value="%">%</option>
                    <option value="">Sayı</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setStatBenchmarks((prev) => prev.filter((item) => item.id !== stat.id))
                    }
                    className="col-span-1 p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 flex justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Önerilen Silahlar & Notlar */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                5. Önerilen Silahlar
              </h3>
              <button
                type="button"
                onClick={() =>
                  setWeaponRecs((prev) => [...prev, { name: '', rarity: 4, note: '' }])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Silah Ekle
              </button>
            </div>

            <div className="space-y-2">
              {weaponRecs.map((w, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={w.name}
                    onChange={(e) => handleWeaponRecChange(idx, 'name', e.target.value)}
                    placeholder="Silah adı"
                    className={`${inputCls} col-span-5`}
                  />
                  <select
                    value={w.rarity}
                    onChange={(e) =>
                      handleWeaponRecChange(idx, 'rarity', Number(e.target.value) as 3 | 4 | 5)
                    }
                    className={`${inputCls} col-span-2`}
                  >
                    <option value={5}>5★</option>
                    <option value={4}>4★</option>
                    <option value={3}>3★</option>
                  </select>
                  <input
                    type="text"
                    value={w.note}
                    onChange={(e) => handleWeaponRecChange(idx, 'note', e.target.value)}
                    placeholder="Not (BiS, F2P...)"
                    className={`${inputCls} col-span-4`}
                  />
                  <button
                    type="button"
                    onClick={() => setWeaponRecs((prev) => prev.filter((_, i) => i !== idx))}
                    className="col-span-1 p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 flex justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div>
              <label className="text-xs text-slate-300 block mb-1">Build Notları (Opsiyonel)</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Takım içi ER notu, önemli constellation veya rotasyon ipucu..."
                className={`${inputCls} resize-none`}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-medium text-slate-200 cursor-pointer"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-sm font-bold text-slate-950 cursor-pointer"
            >
              {editingCharacter ? 'Değişiklikleri Kaydet' : 'Karakteri Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}