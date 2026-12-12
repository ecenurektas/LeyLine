import type { ElementType } from '../Interfaces/ICharacter';

export interface IElementStyle {
  badge: string;
  border: string;
  bar: string;
  text: string;
  avatarBg: string;
  labelTr: string;
}

export const elementStyles: Record<ElementType, IElementStyle> = {
  Pyro: {
    badge: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    border: 'border-orange-500/40',
    bar: 'bg-gradient-to-r from-red-500 to-orange-400',
    text: 'text-orange-400',
    avatarBg: 'bg-gradient-to-br from-red-600/40 to-orange-500/20 text-orange-200 border-orange-500/40',
    labelTr: 'Pyro (Ateş)',
  },
  Hydro: {
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    border: 'border-sky-500/40',
    bar: 'bg-gradient-to-r from-blue-500 to-sky-400',
    text: 'text-sky-400',
    avatarBg: 'bg-gradient-to-br from-blue-600/40 to-sky-500/20 text-sky-200 border-sky-500/40',
    labelTr: 'Hydro (Su)',
  },
  Anemo: {
    badge: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    border: 'border-teal-500/40',
    bar: 'bg-gradient-to-r from-emerald-500 to-teal-300',
    text: 'text-teal-400',
    avatarBg: 'bg-gradient-to-br from-emerald-600/40 to-teal-400/20 text-teal-200 border-teal-500/40',
    labelTr: 'Anemo (Rüzgar)',
  },
  Electro: {
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    border: 'border-purple-500/40',
    bar: 'bg-gradient-to-r from-violet-600 to-purple-400',
    text: 'text-purple-400',
    avatarBg: 'bg-gradient-to-br from-violet-600/40 to-purple-500/20 text-purple-200 border-purple-500/40',
    labelTr: 'Electro (Elektrik)',
  },
  Dendro: {
    badge: 'bg-lime-500/15 text-lime-300 border-lime-500/30',
    border: 'border-lime-500/40',
    bar: 'bg-gradient-to-r from-green-600 to-lime-400',
    text: 'text-lime-400',
    avatarBg: 'bg-gradient-to-br from-green-600/40 to-lime-500/20 text-lime-200 border-lime-500/40',
    labelTr: 'Dendro (Doğa)',
  },
  Cryo: {
    badge: 'bg-cyan-400/15 text-cyan-200 border-cyan-400/30',
    border: 'border-cyan-400/40',
    bar: 'bg-gradient-to-r from-sky-400 to-cyan-200',
    text: 'text-cyan-300',
    avatarBg: 'bg-gradient-to-br from-sky-500/40 to-cyan-300/20 text-cyan-100 border-cyan-400/40',
    labelTr: 'Cryo (Buz)',
  },
  Geo: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    border: 'border-amber-500/40',
    bar: 'bg-gradient-to-r from-yellow-600 to-amber-400',
    text: 'text-amber-400',
    avatarBg: 'bg-gradient-to-br from-yellow-600/40 to-amber-500/20 text-amber-200 border-amber-500/40',
    labelTr: 'Geo (Toprak)',
  },
};

export const ALL_ELEMENTS: ElementType[] = [
  'Pyro',
  'Hydro',
  'Anemo',
  'Electro',
  'Dendro',
  'Cryo',
  'Geo',
];