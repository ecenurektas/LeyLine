import type { FarmDayGroup, ICharacter } from '../Interfaces/ICharacter';
import type { IResourceState } from '../Interfaces/IResource';

export const defaultResources: IResourceState = {
  currentResin: 160,
  maxResin: 200,
  condensedResin: 3,
  fragileResin: 12,
  currentMora: 1450000,
};

const TALENT_MORA_COSTS: Record<number, number> = {
  2: 12500,
  3: 17500,
  4: 25000,
  5: 30000,
  6: 37500,
  7: 120000,
  8: 260000,
  9: 450000,
  10: 700000,
};

export function calculateTalentMora(current: number, target: number): number {
  let total = 0;
  const start = Math.max(1, current);
  const end = Math.min(10, target);
  for (let lvl = start + 1; lvl <= end; lvl++) {
    total += TALENT_MORA_COSTS[lvl] ?? 0;
  }
  return total;
}

export function calculateRemainingMora(char: ICharacter): number {
  const charLvlDiff = Math.max(0, char.targetLevel - char.level);
  const charMora = charLvlDiff * 24000;

  const weaponLvlDiff = Math.max(0, char.targetWeaponLevel - char.weaponLevel);
  const weaponMora = weaponLvlDiff * 11500;

  const talentMora =
    calculateTalentMora(char.talents.normal, char.targetTalents.normal) +
    calculateTalentMora(char.talents.skill, char.targetTalents.skill) +
    calculateTalentMora(char.talents.burst, char.targetTalents.burst);

  return charMora + weaponMora + talentMora;
}

export function calculateEstimatedResin(char: ICharacter): number {
  const charLvlDiff = Math.max(0, char.targetLevel - char.level);
  const weaponLvlDiff = Math.max(0, char.targetWeaponLevel - char.weaponLevel);
  const talentDiff =
    Math.max(0, char.targetTalents.normal - char.talents.normal) +
    Math.max(0, char.targetTalents.skill - char.talents.skill) +
    Math.max(0, char.targetTalents.burst - char.talents.burst);

  const levelResin = Math.ceil(charLvlDiff / 10) * 60;
  const weaponResin = Math.ceil(weaponLvlDiff / 15) * 40;
  const talentResin = talentDiff * 60;
  const moraResin = Math.ceil(calculateRemainingMora(char) / 60000) * 20;

  return levelResin + weaponResin + talentResin + moraResin;
}

export function calculateStatProgress(char: ICharacter): {
  metCount: number;
  totalCount: number;
  percentage: number;
} {
  const totalCount = char.statBenchmarks.length;
  if (totalCount === 0) return { metCount: 0, totalCount: 0, percentage: 100 };

  const metCount = char.statBenchmarks.filter((s) => s.current >= s.target).length;
  const ratioSum = char.statBenchmarks.reduce(
    (acc, s) => acc + Math.min(1, s.target > 0 ? s.current / s.target : 1),
    0
  );

  return {
    metCount,
    totalCount,
    percentage: Math.round((ratioSum / totalCount) * 100),
  };
}

export function calculateBuildProgress(char: ICharacter): number {
  const levelRatio = char.targetLevel > 0 ? Math.min(1, char.level / char.targetLevel) : 1;
  const weaponRatio =
    char.targetWeaponLevel > 0 ? Math.min(1, char.weaponLevel / char.targetWeaponLevel) : 1;

  const currentTalentSum = char.talents.normal + char.talents.skill + char.talents.burst;
  const targetTalentSum =
    char.targetTalents.normal + char.targetTalents.skill + char.targetTalents.burst;
  const talentRatio = targetTalentSum > 0 ? Math.min(1, currentTalentSum / targetTalentSum) : 1;

  const statRatio = calculateStatProgress(char).percentage / 100;

  // Ağırlık: Seviye %25, Silah %20, Talent %30, Minimum Statlar %25
  return Math.round((levelRatio * 0.25 + weaponRatio * 0.2 + talentRatio * 0.3 + statRatio * 0.25) * 100);
}

export function getTodayFarmInfo(): {
  dayNameTr: string;
  activeGroup: FarmDayGroup | 'All';
} {
  const day = new Date().getDay(); // 0 = Pazar, 1 = Pazartesi ...
  const names = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

  let activeGroup: FarmDayGroup | 'All' = 'All';
  if (day === 1 || day === 4) activeGroup = 'Mon/Thu';
  else if (day === 2 || day === 5) activeGroup = 'Tue/Fri';
  else if (day === 3 || day === 6) activeGroup = 'Wed/Sat';

  return { dayNameTr: names[day], activeGroup };
}

export function isDomainOpenToday(farmDays: FarmDayGroup): boolean {
  const { activeGroup } = getTodayFarmInfo();
  return activeGroup === 'All' || activeGroup === farmDays;
}

export function formatFarmDaysTr(farmDays: FarmDayGroup): string {
  switch (farmDays) {
    case 'Mon/Thu':
      return 'Pzt / Per / Paz';
    case 'Tue/Fri':
      return 'Sal / Cum / Paz';
    case 'Wed/Sat':
      return 'Çar / Cmt / Paz';
  }
}

export function formatMora(amount: number): string {
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(2)}M`;
  if (amount >= 1_000) return `${Math.round(amount / 1_000)}K`;
  return String(amount);
}

export function getTotalEffectiveResin(res: IResourceState): number {
  return res.currentResin + res.condensedResin * 40 + res.fragileResin * 60;
}

export function getNextPriorityStep(char: ICharacter): string {
  if (char.weaponLevel < char.targetWeaponLevel) {
    return `Silahı yükselt (${char.weaponLevel} → ${char.targetWeaponLevel})`;
  }
  if (char.level < char.targetLevel) {
    return `Karakter seviyesini artır (${char.level} → ${char.targetLevel})`;
  }
  if (
    char.talents.normal < char.targetTalents.normal ||
    char.talents.skill < char.targetTalents.skill ||
    char.talents.burst < char.targetTalents.burst
  ) {
    return `${char.talentBook} kitaplarıyla talent kas`;
  }
  const { metCount, totalCount } = calculateStatProgress(char);
  if (metCount < totalCount) {
    return `${char.artifactRec.setName} artifact farmla`;
  }
  return 'Minimum build hedefleri tamamlandı!';
}