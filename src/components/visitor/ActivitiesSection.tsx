import React, { useState } from 'react';
import { ArrowRight, Plus, Trophy } from 'lucide-react';
import { useT } from '../../i18n';
import { activitiesMessages } from '../../i18n/messages/activities';
import { AdvancedArt, ArduinoArt, Design3dArt, ElectronicsArt, GlobeArt, LegoArt, TrophyArt } from './ActivityArt';
import { Reveal } from './RoboticsArt';

type Key = keyof (typeof activitiesMessages)['en'];

/** The club's seven activities. Levels (L) or challenges (C) are message keys a{n}L1…, a{n}C1… */
const ACTIVITIES: { n: number; bg: string; art: React.ReactNode; kind: 'L' | 'C'; count: number; badge?: 'national' | 'international' }[] = [
  { n: 1, bg: 'from-[#b5173a] to-[#8f1030]', art: <LegoArt />, kind: 'L', count: 3 },
  { n: 2, bg: 'from-[#2f3478] to-[#1e2257]', art: <ArduinoArt />, kind: 'L', count: 3 },
  { n: 3, bg: 'from-[#0f8a7c] to-[#0a6a62]', art: <ElectronicsArt />, kind: 'L', count: 3 },
  { n: 4, bg: 'from-[#6a45b5] to-[#4a2f8f]', art: <Design3dArt />, kind: 'L', count: 3 },
  { n: 6, bg: 'from-[#cf4a22] to-[#a8381a]', art: <TrophyArt />, kind: 'C', count: 5, badge: 'national' },
  { n: 7, bg: 'from-[#2f63b8] to-[#214b96]', art: <GlobeArt />, kind: 'C', count: 2, badge: 'international' },
  { n: 5, bg: 'from-[#1a3a5a] to-[#122b45]', art: <AdvancedArt />, kind: 'L', count: 3 }
];

const Picture: React.FC<{ bg: string; badge: string; children: React.ReactNode; className?: string }> = ({ bg, badge, children, className = '' }) => (
  <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${bg} ${className}`} aria-hidden="true">
    <span className="absolute top-3 start-3 z-10 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-heading shadow-sm">{badge}</span>
    <svg viewBox="0 0 300 130" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  </div>
);

export const ActivitiesSection: React.FC = () => {
  const t = useT(activitiesMessages);
  const [open, setOpen] = useState<number | null>(null);
  const tk = (k: string) => t(k as Key);

  const card = (a: (typeof ACTIVITIES)[number], i: number) => {
    const isOpen = open === a.n;
    const wide = a.n === 5;
    const badge = a.badge === 'national' ? t('badgeNational') : a.badge === 'international' ? t('badgeInternational') : wide ? t('badgeAdvanced') : t('levelsBadge', { n: a.count });
    const tags = tk(`a${a.n}Tags`).split('|');
    const items = (
      <ol className="divide-y divide-line">
        {Array.from({ length: a.count }, (_, j) => {
          const id = `activity-${a.n}-${j}`;
          return (
            <li key={j} className="flex items-center gap-3 py-2.5 text-sm font-semibold text-heading">
              <span className="grid place-items-center w-5 h-5 rounded-full bg-brand/10 text-[10px] font-bold text-brand shrink-0" dir="ltr">
                {a.kind === 'L' ? j + 1 : '✦'}
              </span>
              <span id={id}>{tk(`a${a.n}${a.kind}${j + 1}`)}</span>
            </li>
          );
        })}
      </ol>
    );
    const toggle = (
      <button
        type="button"
        onClick={() => setOpen(isOpen ? null : a.n)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-3 border-t border-line pt-3 text-sm font-semibold text-heading cursor-pointer"
      >
        <span>{a.kind === 'L' ? t('levelsLabel') : t('challengesLabel')}</span>
        <Plus className={`w-4 h-4 text-brand transition-transform ${isOpen ? 'rotate-45' : ''}`} />
      </button>
    );
    const info = (
      <>
        <h3 className="font-display text-2xl font-semibold text-heading leading-snug">{tk(`a${a.n}Name`)}</h3>
        <p className="text-sm text-muted leading-relaxed">{tk(`a${a.n}Desc`)}</p>
        <div className="rounded-2xl bg-paper px-4 py-3">
          <p className="text-xs font-bold text-brand">{t('toolsUse')}</p>
          <p className="mt-1 text-xs text-muted leading-relaxed">{tk(`a${a.n}Tools`)}</p>
        </div>
      </>
    );
    const chips = (
      <ul className="flex flex-wrap gap-1.5">
        {tags.map((x) => (
          <li key={x} className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-semibold text-muted">
            {x}
          </li>
        ))}
      </ul>
    );
    if (wide)
      return (
        <Reveal key={a.n} y={20} className="md:col-span-2 lg:col-span-3">
          <article className="rounded-[28px] bg-white soft-shadow p-3 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-5">
            <Picture bg={a.bg} badge={badge} className="min-h-44">{a.art}</Picture>
            <div className="p-2 sm:p-4 grid sm:grid-cols-2 gap-5">
              <div className="space-y-3">{info}</div>
              <div className="flex flex-col gap-3">
                {toggle}
                {isOpen && items}
                <div className="mt-auto">{chips}</div>
              </div>
            </div>
          </article>
        </Reveal>
      );
    return (
      <Reveal key={a.n} delay={(i % 3) * 0.08} y={20}>
        <article className="h-full rounded-[28px] bg-white soft-shadow p-3 flex flex-col gap-4">
          <Picture bg={a.bg} badge={badge} className="aspect-[300/130]">{a.art}</Picture>
          <div className="px-2 pb-2 flex flex-col gap-3 flex-1">
            {info}
            <div className="mt-auto space-y-3">
              {toggle}
              {isOpen && items}
              {chips}
            </div>
          </div>
        </article>
      </Reveal>
    );
  };

  return (
    <>
      <p className="max-w-3xl mx-auto text-center text-sm text-muted leading-relaxed">{t('placement')}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">{ACTIVITIES.map(card)}</div>
      <Progression />
    </>
  );
};

/** The learning paths, as in the club's diagram: four tracks, three levels each, then the competitions */
const TRACKS: { name: Key; first: number }[] = [
  { name: 'a2Name', first: 1 },
  { name: 'a3Name', first: 4 },
  { name: 'a4Name', first: 7 },
  { name: 'a1Name', first: 10 }
];
const LEVEL_TINT = ['bg-[#f8eeee]', 'bg-[#f6e6e7]', 'bg-[#f8dfe3]'];

const Arrow: React.FC<{ teal?: boolean }> = ({ teal }) => <ArrowRight className={`w-5 h-5 shrink-0 rtl:rotate-180 ${teal ? 'text-[#0f766e]' : 'text-brand'}`} aria-hidden="true" />;

const Progression: React.FC = () => {
  const t = useT(activitiesMessages);
  const tk = (k: string) => t(k as Key);
  return (
    <Reveal y={20}>
      <div className="rounded-[28px] bg-white soft-shadow p-5 sm:p-8 space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-heading">{t('progTitle')}</h3>
          <p className="text-sm text-muted leading-relaxed">{t('progText')}</p>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[760px] grid grid-cols-[9rem_1.5rem_1fr_1.5rem_1fr_1.5rem_1fr_1.5rem_1.25fr] gap-y-2 items-center text-sm">
            {/* column titles */}
            <div className="text-xs font-bold uppercase tracking-wide text-brand text-center">{t('progTrainingCol')}</div>
            <div />
            {[1, 2, 3].map((n) => (
              <React.Fragment key={n}>
                <div className="text-xs font-bold uppercase tracking-wide text-brand text-center">{t('progLevel', { n })}</div>
                <div />
              </React.Fragment>
            ))}
            <div className="text-xs font-bold uppercase tracking-wide text-brand text-center">{t('progCompetitionsCol')}</div>

            {TRACKS.map((r, i) => (
              <React.Fragment key={r.name}>
                <div className="rounded-2xl bg-[#2e2430] text-white font-bold text-center px-3 py-5">{tk(r.name)}</div>
                {[0, 1, 2].map((j) => (
                  <React.Fragment key={j}>
                    <div className="flex justify-center"><Arrow /></div>
                    <div className={`rounded-2xl ${LEVEL_TINT[j]} text-heading text-center px-3 py-5 min-h-[4.5rem] grid place-items-center`}>{tk(`d${r.first + j}`)}</div>
                  </React.Fragment>
                ))}
                {i < 3 ? (
                  <div className="flex justify-center">
                    <Arrow teal />
                  </div>
                ) : (
                  <div />
                )}
                {i === 0 && (
                  <div className="row-span-3 col-start-9 row-start-2 self-stretch ms-2 rounded-2xl bg-[#dff1ef] p-4 text-center grid place-content-center gap-3">
                    <div className="font-display text-xl font-bold text-[#0f766e] leading-tight">{t('progIntl')}</div>
                    <div>
                      <div className="font-bold text-heading">{t('progIntlSkills')}</div>
                      <div className="text-muted">{t('progIntlSkillsList')}</div>
                    </div>
                  </div>
                )}
                {i === 3 && <div className="col-start-9 ms-2 rounded-2xl bg-[#f3f1f5] text-center text-sm px-3 py-4 text-heading"><b>{t('progLegoNote')}</b></div>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#fde9ec] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <span className="font-bold uppercase text-brand text-sm sm:w-32 shrink-0">{t('progAnyTrack')}</span>
          <span className="font-bold text-heading flex-1">{t('progAnyTrackText')}</span>
          <Arrow />
          <span className="rounded-2xl bg-brand text-white font-display text-lg font-bold px-5 py-3 text-center">{t('progNationalComp')}</span>
        </div>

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
