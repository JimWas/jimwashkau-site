import cozy from './assets/bb8-portraits/bb8-cozy-portrait.svg';
import nap from './assets/bb8-portraits/bb8-recharge-nap.svg';
import stars from './assets/bb8-portraits/bb8-stargazing.svg';
import nineCozy from './assets/bb9e-portraits/cozy.svg';
import nineNap from './assets/bb9e-portraits/nap.svg';
import nineStars from './assets/bb9e-portraits/stars.svg';
export type DroidId = 'bb8' | 'bb9e';
export const droidProfiles = {
  bb8: { name: 'BB-8', portraits: [cozy, nap, stars], link: 'https://starwars.fandom.com/wiki/BB-8' },
  bb9e: { name: 'BB-9E', portraits: [nineCozy, nineNap, nineStars], link: 'https://starwars.fandom.com/wiki/BB-9E' },
} as const;
export function readResident(_search: string, pathname = ''): DroidId {
  const path = pathname.replace(/\/+$/, '');
  if (path === '/bb9' || path === '/bb9-e') return 'bb9e';
  return 'bb8';
}
