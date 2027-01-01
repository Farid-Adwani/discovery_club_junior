import { useApp } from '../../context/AppContext';
import { INITIAL_TRAINERS } from '../../data/initialData';
import { hasMap, publishedFaq, type Site } from '../../data/siteContent';
import { useSite } from '../common/siteHooks';
import type { LandingSection } from '../../data/landing';
import type { SiteTeamMember, Trainer } from '../../types';
import type { PublicPage } from '../../utils/routes';

/** Coaches on the home page: always the club's trainers of Admin → Team (never the built-in demo ones) */
export const landingCoaches = (trainers: Trainer[]) =>
  (trainers === INITIAL_TRAINERS ? [] : trainers)
    .filter((tr) => !tr.hideOnSite)
    .map((tr) => ({ id: tr.id, name: tr.name, role: tr.specialty || tr.specialization, photo: tr.avatar }));

/** Everyone in the home page's team section: the coaches, then the admins and workers (a coach is not repeated) */
export const landingTeam = (trainers: Trainer[], siteTeam: SiteTeamMember[]) => {
  const coaches = landingCoaches(trainers);
  const names = new Set(coaches.map((c) => c.name.trim().toLowerCase()));
  return [
    ...coaches.map((c) => ({ ...c, kind: 'coach' as const })),
    ...siteTeam
      .filter((m) => !names.has(m.name.trim().toLowerCase()))
      .map((m) => ({ id: m.id, name: m.name, role: m.jobTitle || '', photo: m.photoURL || '', kind: m.role }))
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
