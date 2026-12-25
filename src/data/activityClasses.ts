import type { ClassStep, ClassText, Group } from '../types';
import { activitiesMessages } from '../i18n/messages/activities';

/**
 * The club's seven activities as classes with their public card (Admin → Classes). Only a starting point for
 * `npm run seed:activities`: once in the database, everything is edited in the admin and nothing here is read by the site.
 * The days, times, rooms and trainers are placeholders: set the real ones in the admin.
 */
const msg = activitiesMessages as unknown as Record<'en' | 'fr' | 'ar', Record<string, string>>;
const text = (key: string, map: (s: string) => string = (s) => s): ClassText => ({ en: map(msg.en[key] ?? ''), fr: map(msg.fr[key] ?? ''), ar: map(msg.ar[key] ?? '') });
const comma = (s: string) => s.split('|').join(', ');

const KIND: Record<number, NonNullable<Group['siteKind']>> = { 5: 'advanced', 6: 'national', 7: 'international' };
/** Position on the page: the advanced card is the wide one at the end */
const ORDER: Record<number, number> = { 1: 1, 2: 2, 3: 3, 4: 4, 6: 5, 7: 6, 5: 7 };

const stepsOf = (n: number): ClassStep[] => {
  if (n === 6) return [1, 2, 3, 4, 5].map((j) => ({ title: text(`a6C${j}`) }));
  if (n === 7) return [{ title: text('a7R1'), detail: text('a7R1d') }, { title: text('a7R2'), detail: text('a7R2d') }, { title: text('a7R3') }];
  return [1, 2, 3].map((j) => ({ title: text(`a${n}S${j}`), detail: text(`a${n}L${j}`) }));
};

export const ACTIVITY_CLASSES: Group[] = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  id: `act-${n}`,
  name: msg.en[`a${n}Name`],
  description: msg.en[`a${n}Desc`],
  pricePerMonth: n === 7 ? 160 : 110, // the fee reference: 110 TND a month, 160 for international competitions
  trainerIds: [],
  dayOfWeek: 'Saturday' as const,
  timeSlot: '09:00 - 11:00',
  room: '',
  onSite: true,
  siteOrder: ORDER[n],
  siteKind: KIND[n] ?? 'levels',
  nameI18n: text(`a${n}Name`),
  descriptionI18n: text(`a${n}Desc`),
  tools: text(`a${n}Tools`),
  tags: text(`a${n}Tags`, comma),
  steps: stepsOf(n)
}));
