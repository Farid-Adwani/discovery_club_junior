import React from 'react';
import { useLanguage, useT, LOCALE_TAG } from '../../i18n';
import { activitiesMessages } from '../../i18n/messages/activities';
import { weekdayName } from '../../utils/schedule';
import type { WeekDay } from '../../types';
import { Reveal } from './RoboticsArt';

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

export const CoachTeam: React.FC = () => {
  const t = useT(activitiesMessages);
  const { lang } = useLanguage();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">
      {TEAM.map((d, i) => (
        <Reveal key={d.day} delay={i * 0.08} y={20}>
          <div className={`rounded-[28px] ${d.bg} p-5 sm:p-6`}>
            <h3 className="font-display text-2xl font-semibold text-heading mb-4">{weekdayName(d.day, LOCALE_TAG[lang])}</h3>
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="text-[11px] font-bold uppercase tracking-wide text-brand">
                  <th scope="col" className="w-12 pb-2 text-start font-bold">{t('colNo')}</th>
                  <th scope="col" className="pb-2 text-start font-bold">{t('colCoach')}</th>
                  <th scope="col" className="pb-2 text-start font-bold">{t('colRole')}</th>
                </tr>
              </thead>
              <tbody>
                {d.coaches.map((c, j) => (
                  <tr key={c.name} className="border-t border-white/70 align-top">
                    <td className="py-2.5 pe-2 font-mono text-xs font-bold text-brand" dir="ltr">{String(j + 1).padStart(2, '0')}</td>
                    <td className="py-2.5 pe-3 font-semibold text-heading">{c.name}</td>
                    <td className="py-2.5 text-heading/80">{t(c.role)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      ))}
    </div>
  );
};
