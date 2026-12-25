import React from 'react';
import { useLanguage, LOCALE_TAG } from '../../i18n';
import { useOverridableT } from '../common/siteHooks';
import { activitiesMessages } from '../../i18n/messages/activities';
import { weekdayName } from '../../utils/schedule';
import type { WeekDay } from '../../types';
import { Reveal } from './RoboticsArt';
import { useApp } from '../../context/AppContext';
import { landingCoaches } from './sections';

type Role = 'roleElectronics' | 'roleMechanics' | 'roleAI' | 'roleArduino' | 'roleArduinoKids' | 'roleLegoKids';

/** The coaching team by training day, in the club's order */
const TEAM: { day: WeekDay; bg: string; coaches: { name: string; role: Role }[] }[] = [
  {
    day: 'Saturday',
    bg: 'bg-pastel-rose',
    coaches: [
      { name: 'Firas', role: 'roleElectronics' },
      { name: 'Malek', role: 'roleMechanics' },
      { name: 'Med Amine Ben Saïd', role: 'roleAI' },
      { name: 'Jaffer', role: 'roleArduino' },
      { name: 'Bachar', role: 'roleArduino' },
      { name: 'Mariem', role: 'roleArduino' },
      { name: 'Ons', role: 'roleArduino' },
      { name: 'Mouadh', role: 'roleArduino' }
    ]
  },
  {
    day: 'Sunday',
    bg: 'bg-pastel-sky',
    coaches: [
      { name: 'Khawla', role: 'roleArduinoKids' },
      { name: 'Fedi', role: 'roleLegoKids' }
    ]
  }
];

const CARD_BG = ['bg-pastel-rose', 'bg-pastel-sky', 'bg-pastel-sun', 'bg-pastel-mint', 'bg-pastel-lilac'];

export const CoachTeam: React.FC = () => {
  const t = useOverridableT(activitiesMessages);
  const { lang } = useLanguage();
  const { trainers } = useApp();
  // A coach's photo comes from Admin → Team when a team member has the same name
  const photoOf = (name: string) => landingCoaches(trainers).find((c) => c.name.trim().toLowerCase() === name.toLowerCase())?.photo;
  return (
    <div className="space-y-12">
      {TEAM.map((d) => (
        <div key={d.day} className="space-y-6">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-heading text-center">{weekdayName(d.day, LOCALE_TAG[lang])}</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {d.coaches.map((c, i) => {
              const photo = photoOf(c.name);
              return (
                <Reveal key={c.name} delay={Math.min(i, 6) * 0.06} y={20} className="w-[calc(50%-0.75rem)] sm:w-60">
                  <div className={`relative h-full rounded-[28px] ${CARD_BG[i % CARD_BG.length]} p-6 text-center`}>
                    <span className="absolute top-3 start-4 font-mono text-[11px] font-bold text-brand/70" dir="ltr" aria-label={`${t('colNo')} ${i + 1}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="mx-auto w-fit rounded-full border-2 border-dashed border-brand/40 p-1.5">
                      {photo ? (
                        <img src={photo} alt="" loading="lazy" decoding="async" width={112} height={112} className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white" />
                      ) : (
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white text-brand grid place-items-center font-display text-3xl font-semibold" aria-hidden="true">
                          {c.name.trim().charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <h4 className="mt-4 font-display text-xl font-semibold text-heading leading-tight">{c.name}</h4>
                    <p className="mt-1 text-sm text-muted">{t(c.role)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
