import React from 'react';
import { useOverridableT } from '../common/siteHooks';
import { activitiesMessages } from '../../i18n/messages/activities';
import { Reveal } from './RoboticsArt';
import { useApp } from '../../context/AppContext';
import { landingTeam } from './sections';

/** Usual role names, translated when the coach record holds one of them (in any of the three languages) */
const ROLES = ['roleElectronics', 'roleMechanics', 'roleAI', 'roleArduino', 'roleArduinoKids', 'roleLegoKids'] as const;

const CARD_BG = ['bg-pastel-rose', 'bg-pastel-sky', 'bg-pastel-sun', 'bg-pastel-mint', 'bg-pastel-lilac'];

/** The coaches, admins and workers of Admin → Team, except those hidden from the website */
export const CoachTeam: React.FC = () => {
  const t = useOverridableT(activitiesMessages);
  const { trainers, siteTeam } = useApp();
  const roleName = (role: string) => {
    const value = role.trim().toLowerCase();
    const key = ROLES.find((k) => Object.values(activitiesMessages).some((m) => m[k].toLowerCase() === value));
    return key ? t(key) : role;
  };
  const team = landingTeam(trainers, siteTeam);
  // One block per kind, coaches first; the card colours run on from one block to the next
  const groups = (
    [
      ['coach', 'tabCoaches'],
      ['admin', 'groupAdmins'],
      ['worker', 'groupWorkers']
    ] as const
  )
    .map(([kind, title]) => ({ kind, title, members: team.filter((c) => c.kind === kind) }))
    .filter((g) => g.members.length > 0);
  return (
    <div className="space-y-12">
      {groups.map((g) => (
        <div key={g.kind} className="space-y-6">
          <h3 className="text-center font-display text-2xl font-semibold text-heading">{t(g.title)}</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {g.members.map((c, i) => (
              <Reveal key={c.id} delay={Math.min(i, 6) * 0.06} y={20} className="w-[calc(50%-0.75rem)] sm:w-60">
                <div className={`h-full rounded-[28px] ${CARD_BG[team.indexOf(c) % CARD_BG.length]} p-6 text-center`}>
                  <div className="mx-auto w-fit rounded-full border-2 border-dashed border-brand/40 p-1.5">
                    {c.photo ? (
                      <img src={c.photo} alt="" loading="lazy" decoding="async" width={112} height={112} className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white" />
                    ) : (
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white text-brand grid place-items-center font-display text-3xl font-semibold" aria-hidden="true">
                        {c.name.trim().charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <h4 className="mt-4 font-display text-xl font-semibold text-heading leading-tight">{c.name}</h4>
                  {(c.role || c.kind !== 'coach') && (
                    <p className="mt-1 text-sm text-muted">{c.role ? roleName(c.role) : t(c.kind === 'admin' ? 'memberAdmin' : 'memberWorker')}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
