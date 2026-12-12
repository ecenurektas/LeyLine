import type { ElementType, FarmDayGroup, ICharacter, WeaponType } from '../Interfaces/ICharacter';
import { ALL_ELEMENTS } from './elementStyles';

interface JmpCharacter {
  id: string;
  name: string;
  vision?: string;
  weapon?: string;
  rarity?: number;
  title?: string;
}

interface GenshinDbCharacter {
  id?: number | string;
  name: string;
  elementText?: string;
  weaponText?: string;
  rarity?: number | string;
  title?: string;
  images?: {
    filename_icon?: string;
    mihoyo_icon?: string;
  };
}

const VALID_WEAPONS: WeaponType[] = ['Sword', 'Claymore', 'Polearm', 'Bow', 'Catalyst'];
const FARM_GROUPS: FarmDayGroup[] = ['Mon/Thu', 'Tue/Fri', 'Wed/Sat'];

function pickDefaultFarmDay(name: string): FarmDayGroup {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash += name.charCodeAt(i);
  }
  return FARM_GROUPS[hash % FARM_GROUPS.length];
}

function createCharacter(params: {
  id: string;
  name: string;
  vision?: string;
  weapon?: string;
  rarity?: number | string;
  title?: string;
  imageUrl?: string;
}): ICharacter {
  const element: ElementType = ALL_ELEMENTS.includes(params.vision as ElementType)
    ? (params.vision as ElementType)
    : 'Anemo';

  const weaponType: WeaponType = VALID_WEAPONS.includes(params.weapon as WeaponType)
    ? (params.weapon as WeaponType)
    : 'Sword';

  const rarity: 4 | 5 = Number(params.rarity) === 5 ? 5 : 4;
  const goblet = element === 'Anemo' ? 'Anemo DMG% / EM' : `${element} DMG%`;

  return {
    id: params.id,
    name: params.name,
    element,
    weaponType,
    rarity,
    role: params.title?.trim() || 'DPS / Support',
    ownership: 'unowned',
    buildStatus: 'none',
    level: 1,
    targetLevel: 90,
    talents: { normal: 1, skill: 1, burst: 1 },
    targetTalents: { normal: 6, skill: 8, burst: 8 },
    weaponName: 'Belirtilmedi',
    weaponLevel: 1,
    targetWeaponLevel: 90,
    farmDays: pickDefaultFarmDay(params.name),
    talentBook: 'Belirtilmedi',
    bossMaterial: 'Belirtilmedi',
    artifactRec: {
        setName: 'Düzenle ile belirle',
        sands: 'ATK% / ER%',
        goblet,
        circlet: 'Crit Rate / Crit DMG',
        subStats: ['Crit Rate', 'Crit DMG', 'ER%', 'ATK%'],
    },
    weaponRecs: [{ name: `Önerilen 4★ ${weaponType}`, rarity: 4, note: 'Düzenle ile güncelle' }],
    statBenchmarks: [
        { id: `${params.id}-er`, label: 'Enerji Yenileme (ER)', current: 100, target: 160, unit: '%' },
        { id: `${params.id}-cr`, label: 'Crit Rate', current: 5, target: 65, unit: '%' },
        { id: `${params.id}-cd`, label: 'Crit DMG', current: 50, target: 130, unit: '%' },
    ],
    imageUrl: params.imageUrl,
    notes: undefined,
  };
}

async function fetchFromJmpBlue(): Promise<ICharacter[]> {
  const res = await fetch('https://genshin.jmp.blue/characters/all');
  if (!res.ok) throw new Error(`jmp.blue HTTP ${res.status}`);
  const data = (await res.json()) as JmpCharacter[];

  return data
    .filter((c) => Boolean(c.id && c.name) && !c.id.startsWith('traveler-'))
    .map((c) =>
        createCharacter({
            id: c.id,
            name: c.name,
            vision: c.vision,
            weapon: c.weapon,
            rarity: c.rarity,
            title: c.title,
        imageUrl: `https://genshin.jmp.blue/characters/${c.id}/icon-big`,
      })
    );
}

async function fetchFromGenshinDb(): Promise<ICharacter[]> {
  const res = await fetch(
    'https://genshin-db-api.vercel.app/api/v5/characters?query=names&matchCategories=true&verboseCategories=true'
  );
  if (!res.ok) throw new Error(`genshin-db HTTP ${res.status}`);
  const data = (await res.json()) as GenshinDbCharacter[];

  return data
    .filter((c) => Boolean(c.name) && c.name !== 'Aether' && c.name !== 'Lumine')
    .map((c) => {
      const slug = c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const iconUrl = c.images?.filename_icon ? 
      `https://enka.network/ui/${c.images.filename_icon}.png` 
      : c.images?.mihoyo_icon || undefined;

      return createCharacter({
        id: slug,
        name: c.name,
        vision: c.elementText,
        weapon: c.weaponText,
        rarity: c.rarity,
        title: c.title,
        imageUrl: iconUrl,
      });
    });
}

export async function fetchAllGenshinCharacters(): Promise<ICharacter[]> {
  try {
    const list = await fetchFromGenshinDb();
    if (list.length > 0) {
      return list.sort((a, b) => a.name.localeCompare(b.name, 'en'));
    }
  } catch (err) {
    console.warn('genshin-db başarısız, yedek API deneniyor:', err);
  }

  const fallbackList = await fetchFromJmpBlue();
  return fallbackList.sort((a, b) => a.name.localeCompare(b.name, 'en'));
}