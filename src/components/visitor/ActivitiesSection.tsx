import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useOverridableT } from '../common/siteHooks';
import { activitiesMessages } from '../../i18n/messages/activities';
import { AdvancedArt, ArduinoArt, Design3dArt, ElectronicsArt, GlobeArt, LegoArt, TrophyArt } from './ActivityArt';
import { PathsDiagram } from './PathsDiagram';
import { Reveal } from './RoboticsArt';

type Key = keyof (typeof activitiesMessages)['en'];

type Row = { title: string; detail?: string };

/** The club's seven activities, in the order of the page */
const ACTIVITIES: { n: number; bg: string; art: React.ReactNode; badge?: 'national' | 'international'; wide?: boolean }[] = [
  { n: 1, bg: 'from-[#b5173a] to-[#8f1030]', art: <LegoArt /> },
  { n: 2, bg: 'from-[#2f3478] to-[#1e2257]', art: <ArduinoArt /> },
  { n: 3, bg: 'from-[#0f8a7c] to-[#0a6a62]', art: <ElectronicsArt /> },
  { n: 4, bg: 'from-[#6a45b5] to-[#4a2f8f]', art: <Design3dArt /> },
  { n: 6, bg: 'from-[#cf4a22] to-[#a8381a]', art: <TrophyArt />, badge: 'national' },
  { n: 7, bg: 'from-[#2f63b8] to-[#214b96]', art: <GlobeArt />, badge: 'international' },
  { n: 5, bg: 'from-[#1a3a5a] to-[#122b45]', art: <AdvancedArt />, wide: true }
];

const Picture: React.FC<{ bg: string; badge: string; children: React.ReactNode; className?: string }> = ({ bg, badge, children, className = '' }) => (
  <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${bg} ${className}`} aria-hidden="true">
    <span className="absolute top-3 start-3 z-10 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-heading shadow-sm">{badge}</span>
    <svg viewBox="0 0 300 130" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  </div>
);

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export const ActivitiesSection: React.FC = () => {
  const t = useOverridableT(activitiesMessages);
  const [open, setOpen] = useState<string | null>(null);
  const tk = (k: string) => t(k as Key);
  const { groups } = useApp();
  // The activities are the classes act-1 … act-7 of Admin → Classes: one removed there is not shown (until they exist,
  // all seven show). Their texts are edited in Admin → Landing page.
  const actClass = (n: number) => groups.find((g) => g.id === `act-${n}`);
  const hasActClasses = groups.some((g) => /^act-\d$/.test(g.id));

  /** What each card lists: the levels (title + what the child does), the five national events, or the international steps */
  const rowsOf = (n: number): Row[] => {
    if (n === 6) return [1, 2, 3, 4, 5].map((j) => ({ title: tk(`a6C${j}`) }));
    if (n === 7) return [{ title: t('a7R1'), detail: t('a7R1d') }, { title: t('a7R2'), detail: t('a7R2d') }, { title: t('a7R3') }];
    return [1, 2, 3].map((j) => ({ title: tk(`a${n}S${j}`), detail: tk(`a${n}L${j}`) }));
  };

  const card = (a: (typeof ACTIVITIES)[number], i: number) => {
    const rows = rowsOf(a.n);
    const numbered = a.n !== 6 && a.n !== 7;
    const badge = a.badge === 'national' ? t('badgeNational') : a.badge === 'international' ? t('badgeInternational') : a.wide ? t('badgeAdvanced') : t('levelsBadge', { n: 3 });
    const tags = tk(`a${a.n}Tags`).split('|');

    const list = (
      <ul className="divide-y divide-line border-t border-line">
        {rows.map((r, j) => {
          const id = `${a.n}-${j}`;
          const isOpen = open === id;
          return (
            <li key={id}>
              <button
                type="button"
                disabled={!r.detail}
                onClick={() => setOpen(isOpen ? null : id)}
                aria-expanded={r.detail ? isOpen : undefined}
                className={`w-full flex items-center gap-3 py-2.5 text-start text-sm font-semibold text-heading ${r.detail ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <span className="grid place-items-center w-5 h-5 rounded-full bg-brand/10 text-[10px] font-bold text-brand shrink-0" dir="ltr">
                  {numbered ? j + 1 : '✦'}
                </span>
                <span className="flex-1">{r.title}</span>
                {r.detail && <Plus className={`w-4 h-4 text-brand shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />}
              </button>
              {r.detail && isOpen && <p className="pb-3 ps-8 text-sm text-muted leading-relaxed">{r.detail}</p>}
            </li>
          );
        })}
      </ul>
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

    if (a.wide)
      return (
        <Reveal key={a.n} y={20} className="md:col-span-2 lg:col-span-3">
          <article className="rounded-[28px] bg-white soft-shadow p-3 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-5">
            <Picture bg={a.bg} badge={badge} className="min-h-44">{a.art}</Picture>
            <div className="p-2 sm:p-4 grid sm:grid-cols-2 gap-5">
              <div className="space-y-3">{info}</div>
              <div className="flex flex-col gap-3 justify-between">
                {list}
                {chips}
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
              {list}
              {chips}
            </div>
          </div>
        </article>
      </Reveal>
    );
  };

  return (
    <>
      <nav aria-label={t('tabActivities')} className="flex flex-wrap items-center justify-center gap-2 -mt-4">
        {[
          { id: 'activities', label: t('tabActivities') },
          { id: 'paths', label: t('tabPaths') },
          { id: 'coaches', label: t('tabCoaches') }
        ].map((c) => (
          <button key={c.id} type="button" onClick={() => scrollTo(c.id)} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-brand hover:border-brand/40 cursor-pointer">
            {c.label}
          </button>
        ))}
      </nav>
      <div id="activities" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {ACTIVITIES.filter((a) => !hasActClasses || actClass(a.n)).map(card)}
      </div>
      <PathsDiagram />
    </>
  );
};
