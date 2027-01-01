import { useApp } from '../../context/AppContext';
import { INITIAL_TRAINERS } from '../../data/initialData';
import { hasMap, publishedFaq, type Site } from '../../data/siteContent';
import { useSite } from '../common/siteHooks';
import type { LandingSection } from '../../data/landing';
import type { SiteTeamMember, Trainer } from '../../types';
import type { Lang } from '../../i18n';
import { personKey } from '../../utils/personKey';
import { inLanguage } from '../../utils/siteLabels';
import type { PublicPage } from '../../utils/routes';

/** Coaches on the home page: always the club's trainers of Admin → Team (never the built-in demo ones) */
export const landingCoaches = (trainers: Trainer[], lang: Lang = 'en') =>
  (trainers === INITIAL_TRAINERS ? [] : trainers)
    .filter((tr) => !tr.hideOnSite)
    .map((tr) => ({ id: tr.id, key: personKey(tr.name), name: inLanguage(tr.nameI18n, lang, tr.name), role: inLanguage(tr.titleI18n, lang, tr.specialty || tr.specialization), photo: tr.avatar }));

/** Everyone in the home page's team section: the coaches, then the admins and workers (a coach is not repeated) */
export const landingTeam = (trainers: Trainer[], siteTeam: SiteTeamMember[], lang: Lang = 'en') => {
  const coaches = landingCoaches(trainers, lang);
  const names = new Set(coaches.map((c) => c.key));
  return [
    ...coaches.map((c) => ({ ...c, kind: 'coach' as const })),
    ...siteTeam
      .filter((m) => !names.has(personKey(m.name)))
      .map((m) => ({ id: m.id, key: personKey(m.name), name: inLanguage(m.nameI18n, lang, m.name), role: inLanguage(m.titleI18n, lang, m.jobTitle || ''), photo: m.photoURL || '', kind: m.role }))
  ];
};

/** The contact section needs at least one way to reach the club */
export const hasContactInfo = (site: Site) => {
  const { whatsapp, email, phone } = site.contact;
  return !!(whatsapp || email || phone || hasMap(site));
};

/** The header links, in page order: home page sections (id = the section's DOM id) and the Events page */
const NAV_SECTIONS = [
  { id: 'about', section: 'how' },
  { id: 'programs', section: 'programs' },
  { id: 'events' },
  { id: 'coaches', section: 'coaches' },
  { id: 'journey', section: 'timeline' },
  { id: 'faq', section: 'faq' },
  { id: 'contact', section: 'contact' }
] as const satisfies readonly { id: string; section?: LandingSection }[];

export type NavSectionId = (typeof NAV_SECTIONS)[number]['id'];

/** Links that open a page of their own (a real address search engines can list); the others scroll the home page */
export const NAV_PAGE: Partial<Record<NavSectionId, PublicPage>> = { programs: 'courses', events: 'events', contact: 'contact' };

/** The linked sections that are on the page: not hidden in Admin → Landing page, and with something to show */
export function useNavSections(): NavSectionId[] {
  const { landing, trainers, siteTeam, events } = useApp();
  const site = useSite();
  const hasContent: Partial<Record<NavSectionId, boolean>> = {
    faq: publishedFaq(site).length > 0,
    contact: hasContactInfo(site),
    coaches: landingTeam(trainers, siteTeam).length > 0,
    events: events.some((e) => e.visible && !e.deletedAt)
  };
  return NAV_SECTIONS.filter((s) => (!('section' in s) || !landing.hidden?.includes(s.section)) && hasContent[s.id] !== false).map((s) => s.id);
}
