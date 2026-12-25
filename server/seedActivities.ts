// Usage: npm run seed:activities
// Adds the club's seven activities as classes (act-1 … act-7) with their public card and picture.
// A class already there only gets the fields it lacks (picture, card texts, levels): what was typed in the admin is never replaced.
import { db } from './db.js';
import { ACTIVITY_CLASSES } from '../src/data/activityClasses';
import { toMillimes, writeMoney } from './money';
import { saveUpload } from './storage';
import { activitySvg } from './activityImages';

for (const g of ACTIVITY_CLASSES) {
  const n = Number(g.id.slice(4));
  const ref = db.collection('groups').doc(g.id);
  const snap = await ref.get();
  const existing = snap.exists ? (snap.data() as Record<string, unknown>) : undefined;
  const imageUrl = existing?.imageUrl || (await saveUpload(`groups/activity-${n}.svg`, activitySvg(n)));
  if (!existing) {
    await ref.set(writeMoney({ ...g, pricePerMonth: toMillimes(g.pricePerMonth), imageUrl }));
    console.log(`${g.id} added: ${g.name}`);
    continue;
  }
  const missing: Record<string, unknown> = {};
  for (const [k, v] of Object.entries({ ...g, imageUrl })) if (['imageUrl', 'onSite', 'siteOrder', 'siteKind', 'nameI18n', 'descriptionI18n', 'tools', 'tags', 'steps'].includes(k) && existing[k] === undefined) missing[k] = v;
  if (Object.keys(missing).length) {
    await ref.set({ ...existing, ...missing });
    console.log(`${g.id} completed: ${Object.keys(missing).join(', ')}`);
  } else console.log(`${g.id} already complete`);
}
process.exit(0);
