import React, { useState } from 'react';
import { ArrowRight, Bot, Box, ChevronDown, Compass, Cpu, Globe, Trophy, Zap } from 'lucide-react';
import { useT } from '../../i18n';
import { activitiesMessages } from '../../i18n/messages/activities';
import { CodeArt, ElectronicsArt, MechanicsArt, CompeteArt } from './LabArt';
import { Reveal } from './RoboticsArt';

type Key = keyof (typeof activitiesMessages)['en'];

/** The club's seven activities. `items` are the level (L) or challenge (C) message keys, in order. */
const ACTIVITIES: { n: number; bg: string; icon: React.ElementType; art?: React.ReactNode; kind: 'L' | 'C'; count: number }[] = [
  { n: 1, bg: 'bg-pastel-rose', icon: Bot, art: <MechanicsArt />, kind: 'L', count: 3 },
  { n: 2, bg: 'bg-pastel-sky', icon: Cpu, art: <CodeArt />, kind: 'L', count: 3 },
  { n: 3, bg: 'bg-pastel-sun', icon: Zap, art: <ElectronicsArt />, kind: 'L', count: 3 },
  { n: 4, bg: 'bg-pastel-mint', icon: Box, kind: 'L', count: 3 },
  { n: 5, bg: 'bg-pastel-lilac', icon: Compass, kind: 'L', count: 3 },
  { n: 6, bg: 'bg-pastel-rose', icon: Trophy, art: <CompeteArt />, kind: 'C', count: 5 },
  { n: 7, bg: 'bg-pastel-sky', icon: Globe, kind: 'C', count: 2 }
];

/** Illustration of a card: a lab drawing, or a big icon on a dotted blueprint when there is no drawing */
const Illustration: React.FC<{ icon: React.ElementType; art?: React.ReactNode }> = ({ icon: Icon, art }) => (
  <div className="relative h-32 rounded-2xl bg-white/70 border-2 border-dashed border-brand/15 p-2 overflow-hidden" aria-hidden="true">
    <div className="absolute inset-0 paper-dots opacity-50" />
    <div className="relative h-full grid place-items-center">{art ?? <Icon className="w-16 h-16 text-brand/70" strokeWidth={1.4} />}</div>
  </div>
);

export const ActivitiesSection: React.FC = () => {
  const t = useT(activitiesMessages);
  const [open, setOpen] = useState<number | null>(null);
  const tk = (k: string) => t(k as Key);

  return (
    <>
      <p className="max-w-3xl mx-auto text-center text-sm text-muted leading-relaxed">{t('placement')}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {ACTIVITIES.map((a, i) => {
          const isOpen = open === a.n;
          const label = a.kind === 'L' ? t('levelsLabel') : t('challengesLabel');
          return (
            <Reveal key={a.n} delay={(i % 3) * 0.08} y={20}>
              <article className={`h-full rounded-[28px] ${a.bg} p-5 flex flex-col gap-4`}>
                <Illustration icon={a.icon} art={a.art} />
                <h3 className="font-display text-2xl font-semibold text-heading leading-snug">{tk(`a${a.n}Name`)}</h3>
                <p className="text-sm text-muted leading-relaxed">{tk(`a${a.n}Desc`)}</p>
                <dl className="space-y-2.5 text-sm">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-brand">{t('toolsLabel')}</dt>
                    <dd className="text-heading/80 leading-relaxed">{tk(`a${a.n}Tools`)}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-brand">{t('skillsLabel')}</dt>
                    <dd className="text-heading/80 leading-relaxed">{tk(`a${a.n}Skills`)}</dd>
                  </div>
                </dl>
                <div className="mt-auto rounded-2xl bg-white/80">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : a.n)}
                    aria-expanded={isOpen}
                    aria-controls={`activity-${a.n}`}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-heading cursor-pointer"
                  >
                    <span>{label}</span>
                    <ChevronDown className={`w-4 h-4 text-brand transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <ol id={`activity-${a.n}`} className="px-4 pb-4 space-y-1.5 text-sm text-heading/80">
                      {Array.from({ length: a.count }, (_, j) => (
                        <li key={j} className="flex gap-2.5">
                          {a.kind === 'L' && <span className="font-mono text-xs font-bold text-brand pt-0.5" dir="ltr">{j + 1}.</span>}
                          {a.kind === 'C' && <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden="true" />}
                          <span>{tk(`a${a.n}${a.kind}${j + 1}`)}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Progression />
    </>
  );
};

/** The levels of each track, left to right, and what a child needs to compete */
const Progression: React.FC = () => {
  const t = useT(activitiesMessages);
  const tk = (k: string) => t(k as Key);
  const tracks = ACTIVITIES.filter((a) => a.kind === 'L');
  return (
    <Reveal y={20}>
      <div className="rounded-[28px] bg-white soft-shadow p-5 sm:p-8 space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-heading">{t('progTitle')}</h3>
          <p className="text-sm text-muted leading-relaxed">{t('progText')}</p>
        </div>
        <ul className="space-y-3">
          {tracks.map((a) => (
            <li key={a.n} className={`rounded-2xl ${a.bg} px-4 py-3 flex flex-col lg:flex-row lg:items-center gap-3`}>
              <span className="lg:w-44 shrink-0 font-display text-lg font-semibold text-heading">{tk(`a${a.n}Name`)}</span>
              {/* the arrows follow the reading direction: left to right in English and French, right to left in Arabic */}
              <div className="flex flex-wrap items-center gap-2">
                {Array.from({ length: a.count }, (_, j) => (
                  <React.Fragment key={j}>
                    {j > 0 && <ArrowRight className="w-4 h-4 text-brand shrink-0 rtl:rotate-180" aria-hidden="true" />}
                    <div className="rounded-xl bg-white/85 px-3 py-1.5 text-xs sm:text-sm text-heading">
                      <span className="font-mono text-[10px] font-bold text-brand block">{t('progLevel', { n: j + 1 })}</span>
                      {tk(`a${a.n}L${j + 1}`)}
                      {a.n === 1 && j === 0 && <span className="mt-1 block text-[10px] font-bold text-[#7a4b00] bg-[#fff1d2] rounded-full px-2 py-0.5 w-fit">{t('progNational')}</span>}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl bg-paper border border-line p-4 sm:p-5 space-y-1.5">
          <h4 className="font-display text-xl font-semibold text-heading flex items-center gap-2">
            <Trophy className="w-5 h-5 text-brand" aria-hidden="true" />
            {t('progCompeteTitle')}
          </h4>
          <p className="text-sm text-muted leading-relaxed">{t('progCompeteText')}</p>
        </div>
      </div>
    </Reveal>
  );
};
