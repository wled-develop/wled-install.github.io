import type { SiteConfig } from '../shared';
import legal from './legal.json';

export const site: SiteConfig = {
  tool: 'install',
  title: { de: 'WLED Software Installation', en: 'WLED Software Installation' },
  languages: ['de', 'en'],
  legal: { imprint: legal.imprint, privacy: legal.privacy },
  counter: true,
};

/** legacy colour sequence of the install page title; invalid CSS names corrected (G-35) */
export const titleColors = [
  'red',
  'orange',
  'darkblue',
  'lightpink',
  'blue',
  'violet',
  'orchid',
  'hotpink',
  'deeppink',
  'lightcoral',
  'darkmagenta',
  'mediumblue',
  'orange',
  'red',
  'dodgerblue',
  'mediumpurple',
  'darkolivegreen',
  'orangered',
  'brown',
  'darkgreen',
  'seagreen',
  'crimson',
  'magenta',
  'darksalmon',
] as const;

export const legalTexts = legal;
