import type { Group } from '../types';
import { activitiesMessages } from '../i18n/messages/activities';

/**
 * The club's seven activities as classes (Admin → Classes). The public Activities section lists the classes
 * with these ids, so removing or renaming one in the admin changes the page. The days, times, rooms and
 * trainers are a starting point: set the real ones in the admin.
 */
const en = activitiesMessages.en as Record<string, string>;

const ACTIVITY_PRICE: Record<number, number> = { 7: 160 }; // International competitions; the others 110 TND a month

export const ACTIVITY_CLASSES: Group[] = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  id: `act-${n}`,
  name: en[`a${n}Name`],
  description: en[`a${n}Desc`],
  pricePerMonth: ACTIVITY_PRICE[n] ?? 110,
  trainerIds: [],
  dayOfWeek: 'Saturday' as const,
  timeSlot: '09:00 - 11:00',
  room: ''
}));
