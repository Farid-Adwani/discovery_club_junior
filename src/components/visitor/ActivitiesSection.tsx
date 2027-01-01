import React, { useState } from 'react';
import { MapPin, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../i18n';
import { useOverridableT } from '../common/siteHooks';
import { activitiesMessages } from '../../i18n/messages/activities';
import { CLASS_DEFAULT_IMAGE, CLASS_PLACES, type ClassText, type Group } from '../../types';
import { PathsDiagram } from './PathsDiagram';
import { Reveal } from './RoboticsArt';

type Row = { title: string; detail?: string };

/** The class's picture (Admin → Classes) with the badge on it */
const Picture: React.FC<{ src: string; badge: string; className?: string }> = ({ src, badge, className = '' }) => (
  <div className={`relative overflow-hidden rounded-2xl bg-paper ${className}`}>
    <span className="absolute top-3 start-3 z-10 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-heading shadow-sm">{badge}</span>
    <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
  </div>
);

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export const ActivitiesSection: React.FC = () => {
  const t = useOverridableT(activitiesMessages);
  const { lang } = useLanguage();
  const [open, setOpen] = useState<string | null>(null);
  const { groups, trainers } = useApp();
  // Every card is a class of Admin → Classes marked "show on the public site": all its content comes from the database
  const cards = groups.filter((g) => g.onSite).sort((a, b) => (a.siteOrder ?? 99) - (b.siteOrder ?? 99));
  const loc = (x: ClassText | undefined, fallback = '') => (x && (x[lang] || x.en || x.fr || x.ar)) || fallback;

  // The cards are listed place by place: the usual places first, then any other one typed in the admin
  const placeOf = (g: Group) => loc(g.place, CLASS_PLACES[0][lang]);
  const rank = (p: string) => (CLASS_PLACES.findIndex((x) => x[lang] === p) + 1 || CLASS_PLACES.length + 1);
  const places = [...new Set(cards.map(placeOf))].sort((a, b) => rank(a) - rank(b));

  const card = (g: Group, i: number) => {
    const kind = g.siteKind || 'levels';
    const rows: Row[] = (g.steps || []).map((st) => ({ title: loc(st.title), detail: loc(st.detail) || undefined }));
    const numbered = kind === 'levels' || kind === 'advanced';
    const wide = kind === 'advanced';
    const badge = kind === 'national' ? t('badgeNational') : kind === 'international' ? t('badgeInternational') : wide ? t('badgeAdvanced') : t('levelsBadge', { n: rows.length });
    const tags = loc(g.tags).split(',').map((x) => x.trim()).filter(Boolean);
    const tools = loc(g.tools);
    const picture = g.imageUrl || CLASS_DEFAULT_IMAGE;
    const place = placeOf(g);
    // The coaches assigned to the class in Admin → Classes
    const coaches = g.trainerIds.map((id) => trainers.find((x) => x.id === id && !x.hideOnSite)).filter((x): x is NonNullable<typeof x> => !!x);

    const list = (
      <ul className="divide-y divide-line border-t border-line">
        {rows.map((r, j) => {
          const id = `${g.id}-${j}`;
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
        <p className="self-start inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-white">
          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
          {place}
        </p>
        <h3 className="font-display text-2xl font-semibold text-heading leading-snug">{loc(g.nameI18n, g.name)}</h3>
        <p className="text-sm text-muted leading-relaxed">{loc(g.descriptionI18n, g.description)}</p>
        {coaches.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label={t('tabCoaches')}>
            {coaches.map((c) => (
              <li key={c.id} className="inline-flex items-center gap-2 rounded-full bg-paper ps-1 pe-3 py-1 text-xs font-semibold text-heading">
                {c.avatar ? (
                  <img src={c.avatar} alt="" loading="lazy" className="w-6 h-6 rounded-full object-cover" />
                ) : (
                  <span className="grid place-items-center w-6 h-6 rounded-full bg-brand/10 text-[10px] font-bold text-brand">{c.name.trim().charAt(0)}</span>
                )}
                {loc(c.nameI18n, c.name)}
              </li>
            ))}
          </ul>
        )}
        {tools && (
          <div className="rounded-2xl bg-paper px-4 py-3">
            <p className="text-xs font-bold text-brand">{t('toolsUse')}</p>
            <p className="mt-1 text-xs text-muted leading-relaxed">{tools}</p>
          </div>
        )}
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
        <Reveal key={g.id} y={20} className="md:col-span-2 lg:col-span-3">
          <article className="rounded-[28px] bg-white soft-shadow p-3 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-5">
            <Picture src={picture} badge={badge} className="min-h-44" />
            <div className="p-2 sm:p-4 grid sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-3">{info}</div>
              <div className="flex flex-col gap-3 justify-between">
                {list}
                {chips}
              </div>
            </div>
          </article>
        </Reveal>
      );
    return (
      <Reveal key={g.id} delay={(i % 3) * 0.08} y={20}>
        <article className="h-full rounded-[28px] bg-white soft-shadow p-3 flex flex-col gap-4">
          <Picture src={picture} badge={badge} className="aspect-[300/130]" />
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
          { id: 'coaches', label: t('tabTeam') }
        ].map((c) => (
          <button key={c.id} type="button" onClick={() => scrollTo(c.id)} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-brand hover:border-brand/40 cursor-pointer">
            {c.label}
          </button>
        ))}
      </nav>
      <div id="activities" className="scroll-mt-24 space-y-12">
        {places.map((p) => (
          <section key={p} aria-label={p} className="space-y-6">
            <h3 className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-semibold text-heading">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-brand text-white shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              {p}
              <span className="flex-1 border-t-2 border-dashed border-brand/30" aria-hidden="true" />
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">{cards.filter((g) => placeOf(g) === p).map(card)}</div>
          </section>
        ))}
      </div>
      <PathsDiagram />
    </>
  );
};
