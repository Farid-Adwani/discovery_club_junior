// Usage: npm run seed:activities
// Adds the club's seven activities as classes (act-1 … act-7) when they are missing.
// Existing classes, including ones changed in the admin, are never touched.
import { db } from './db.js';
import { ACTIVITY_CLASSES } from '../src/data/activityClasses';
import { toMillimes, writeMoney } from './money';

for (const g of ACTIVITY_CLASSES) {
  const ref = db.collection('groups').doc(g.id);
  if ((await ref.get()).exists) {
    console.log(`${g.id} already there, skipped`);
    continue;
  }
  await ref.set(writeMoney({ ...g, pricePerMonth: toMillimes(g.pricePerMonth) }));
  console.log(`${g.id} added: ${g.name}`);
}
process.exit(0);
