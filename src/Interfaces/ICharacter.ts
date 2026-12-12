export type ElementType = 'Pyro' | 'Hydro' | 'Anemo' | 'Electro' | 'Dendro' | 'Cryo' | 'Geo';
export type WeaponType = 'Sword' | 'Claymore' | 'Polearm' | 'Bow' | 'Catalyst';
export type OwnershipStatus = 'unowned' | 'wishlist' | 'owned';
export type BuildStatus = 'none' | 'building' | 'built';
export type FarmDayGroup = 'Mon/Thu' | 'Tue/Fri' | 'Wed/Sat';

export interface IStatBenchmark {
  id: string;
  label: string;
  current: number;
  target: number;
  unit: '%' | '';
}

export interface IArtifactRec {
  setName: string;
  sands: string;
  goblet: string;
  circlet: string;
  subStats: string[];
}

export interface IWeaponRec {
  name: string;
  rarity: 3 | 4 | 5;
  note: string;
}

export interface ITalentLevels {
  normal: number;
  skill: number;
  burst: number;
}

export interface ICharacter {
  id: string;
  name: string;
  element: ElementType;
  weaponType: WeaponType;
  rarity: 4 | 5;
  role: string;
  ownership: OwnershipStatus;
  buildStatus: BuildStatus;
  level: number;
  targetLevel: number;
  talents: ITalentLevels;
  targetTalents: ITalentLevels;
  weaponName: string;
  weaponLevel: number;
  targetWeaponLevel: number;
  farmDays: FarmDayGroup;
  talentBook: string;
  bossMaterial: string;
  artifactRec: IArtifactRec;
  weaponRecs: IWeaponRec[];
  statBenchmarks: IStatBenchmark[];
  imageUrl?: string;
  notes?: string;
  isCustom?: boolean;
}