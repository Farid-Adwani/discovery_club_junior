/**
 * What the admin can change on the public landing page (Admin → Landing page).
 * Texts are overrides of the visitor messages: an empty field keeps the default wording.
 * Shared by the server (validation) and the app.
 */

/** Sections that can be hidden (the hero always shows) */
export const LANDING_SECTIONS = ['how', 'programs', 'coaches', 'game', 'countdown', 'timeline', 'museum', 'testimonials', 'faq', 'contact', 'cta'] as const;
export type LandingSection = (typeof LANDING_SECTIONS)[number];

export const LANDING_LANGS = ['fr', 'en', 'ar'] as const;
export type LandingLang = (typeof LANDING_LANGS)[number];

/** Editor sections: the hero, the counters, every landing section, and two that are not on the page itself */
export type LandingGroupId = 'hero' | 'stats' | 'menu' | 'seo' | 'legal' | LandingSection;

/** Editable texts, grouped by section, in page order (every text of the public page is here) */
export const LANDING_TEXT_GROUPS: { id: LandingGroupId; keys: readonly string[] }[] = [
  {
    id: 'hero',
    keys: ['heroBadgeEurobot', 'heroFans', 'heroLine1', 'heroBeforeWord', 'heroWords', 'heroAfterWord', 'heroLine3', 'heroIntro', 'heroLocation', 'chipAges', 'heroPodiums', 'heroHandNote', 'heroRingText', 'heroPolaroid', 'heroCountries', 'ribbonWords', 'registerChild', 'explorePrograms']
  },
  { id: 'menu', keys: ['navHome', 'navClasses', 'navCoaches', 'navMethod', 'navJourney', 'navFaq', 'navEvents', 'navMore', 'join', 'signIn', 'contactUs', 'footerTagline', 'copyright', 'learningTracks', 'campusLocation', 'clubPortals', 'portalPublic', 'portalRegister', 'portalSignIn', 'followFacebook', 'backToTop', 'privacyPolicy', 'terms', 'legal'] },
  { id: 'stats', keys: ['statBuilders', 'statWorkshops', 'statRobots', 'statTrophies'] },
  {
    id: 'how',
    keys: ['howEyebrow', 'howTitle', 'howText', 'stepBuildTitle', 'stepBuildText', 'stepWireTitle', 'stepWireText', 'stepCodeTitle', 'stepCodeText', 'stepCompeteTitle', 'stepCompeteText']
  },
  {
    id: 'programs',
    keys: [
      'programsEyebrow', 'programsTitle', 'programsText', 'a1Name', 'a1Desc', 'a1Tools', 'a1Tags', 'a1L1',
      'a1L2', 'a1L3', 'a1S1', 'a1S2', 'a1S3', 'a2Name', 'a2Desc', 'a2Tools',
      'a2Tags', 'a2L1', 'a2L2', 'a2L3', 'a2S1', 'a2S2', 'a2S3', 'a3Name',
      'a3Desc', 'a3Tools', 'a3Tags', 'a3L1', 'a3L2', 'a3L3', 'a3S1', 'a3S2',
      'a3S3', 'a4Name', 'a4Desc', 'a4Tools', 'a4Tags', 'a4L1', 'a4L2', 'a4L3',
      'a4S1', 'a4S2', 'a4S3', 'a5Name', 'a5Desc', 'a5Tools', 'a5Tags', 'a5L1',
      'a5L2', 'a5L3', 'a5S1', 'a5S2', 'a5S3', 'a6Name', 'a6Desc', 'a6Tools',
      'a6Tags', 'a6C1', 'a6C2', 'a6C3', 'a6C4', 'a6C5', 'a7Name', 'a7Desc',
      'a7Tools', 'a7Tags', 'a7R1', 'a7R1d', 'a7R2', 'a7R2d', 'a7R3', 'toolsLabel',
      'skillsLabel', 'levelsLabel', 'challengesLabel', 'show', 'hide', 'colNo', 'colCoach', 'colRole',
      'roleElectronics', 'roleMechanics', 'roleAI', 'roleArduino', 'roleArduinoKids', 'roleLegoKids', 'progTitle', 'progText',
      'progLevel', 'toolsUse', 'levelsBadge', 'badgeNational', 'badgeInternational', 'badgeAdvanced', 'tabActivities', 'tabPaths',
      'tabCoaches', 'pathsColBuild', 'pathsColRequired', 'pathsColNext', 'pathsStart', 'pathsStartSub', 'trLego', 'trArduino',
      'trElectronics', 'trMechanics', 'pathsBoth', 'pathsLevelOf', 'oNational', 'oNationalLego', 'oAI', 'oAISub',
      'oAdv', 'oAdvSub', 'oIntl', 'oIntlSub', 'oIntlNote', 'oNationalStd', 'oEither', 'pathsFollow',
      'pathsNextTitle', 'goLego', 'goStd', 'goAI', 'goAdv', 'goIntl', 'needLego', 'needStd1',
      'needStd2', 'needAI', 'needAdv', 'needIntl'
    ]
  },
  { id: 'coaches', keys: ['coachesEyebrow', 'coachesTitle', 'coachesText'] },
  { id: 'game', keys: ['gameEyebrow', 'gameTitle', 'gameText'] },
  { id: 'countdown', keys: ['nextEyebrow', 'nextTitle', 'nextText', 'days', 'hours', 'mins', 'secs'] },
  {
    id: 'timeline',
    keys: [
      'timelineEyebrow', 'timelineTitle', 'timelineText', 'timelineViews', 'timelineViewAlbums', 'timelineView3d', 'timelineView3dHint',
      'timelineYears', 'timelineAlbums', 'timelinePhotos', 'timelineYearCount', 'kindCompetition', 'kindWorkshop', 'kindCeremony', 'kindTeam',
      'timelineChooseYear', 'timelinePrevYear', 'timelineNextYear', 'timelineOpenAlbum', 'viewerPrev', 'viewerNext', 'viewerCount', 'close'
    ]
  },
  // the 3D museum button of the timeline: no texts of its own, only its switch
  { id: 'museum', keys: [] },
  { id: 'testimonials', keys: ['testimonialsEyebrow', 'testimonialsTitle'] },
  { id: 'faq', keys: ['faqEyebrow', 'faqTitle'] },
  {
    id: 'contact',
    keys: [
      'contactEyebrow', 'contactTitle', 'contactText', 
      'whatsappUs', 'callUs', 'emailUs', 'openInMaps', 'mapTitle', 'whatsappHello', 'whatsappFloat'
    ]
  },
  { id: 'cta', keys: ['ctaTitle', 'ctaText'] },
  // Not sections of the page: the club's legal details, and the title and description shown by search engines
  { id: 'legal', keys: [] },
  { id: 'seo', keys: ['metaTitle', 'metaDescription'] }
];

export const LANDING_TEXT_KEYS: ReadonlySet<string> = new Set(LANDING_TEXT_GROUPS.flatMap((g) => g.keys));

/** Shown as a multi-line field */
export const LANDING_LONG_KEYS: ReadonlySet<string> = new Set(['heroIntro', 'howText', 'nextText', 'programsText', 'ctaText', 'stepBuildText', 'stepWireText', 'stepCodeText', 'stepCompeteText', 'coachesText', 'contactText', 'gameText', 'timelineText', 'timelineView3dHint', 'metaDescription', 'footerTagline', 'a1Desc', 'a1Tools', 'a1L1', 'a1L2', 'a1L3', 'a2Desc', 'a2Tools', 'a2L1', 'a2L2', 'a2L3', 'a3Desc', 'a3Tools', 'a3L1', 'a3L2', 'a3L3', 'a4Desc', 'a4Tools', 'a4L1', 'a4L2', 'a4L3', 'a5Desc', 'a5Tools', 'a5L1', 'a5L2', 'a5L3', 'a6Desc', 'a6Tools', 'a6C1', 'a6C2', 'a6C3', 'a6C4', 'a6C5', 'a7Desc', 'a7Tools', 'a1S1', 'a1S2', 'a1S3', 'a2S1', 'a2S2', 'a2S3', 'a3S1', 'a3S2', 'a3S3', 'a4S1', 'a4S2', 'a4S3', 'a5S1', 'a5S2', 'a5S3', 'a7R1d', 'a7R2d', 'progText', 'oIntlNote', 'pathsFollow']);

export const LANDING_STAT_KEYS = ['builders', 'workshops', 'robots', 'trophies'] as const;
export type LandingStat = (typeof LANDING_STAT_KEYS)[number];

/** A text in the three languages */
export type LText = { en: string; fr: string; ar: string };

/** One of the photos taking turns in the hero arch, with its two caption lines */
export interface LandingPhoto {
  img: string;
  tag: LText;
  title: LText;
}

/** Photos of the hero (missing = the built-in ones) */
export interface LandingMedia {
  heroPhotos?: LandingPhoto[];
  /** The tilted polaroid */
  polaroid?: string;
  /** The small picture of the highlight card */
  highlight?: string;
}

/**
 * The club's details shown on the site; a part that is missing keeps the defaults of src/data/siteContent.ts.
 * (Classes and coaches are not here: the page shows those of Admin → Classes and Admin → Team.)
 */
export interface SiteInfo {
  contact?: { phone: string; whatsapp: string; email: string; facebook: string; instagram: string };
  address?: { street: LText; city: LText; lat: number; lng: number };
  openingHours?: LText;
  faq?: { q: LText; a: LText }[];
  testimonials?: { quote: LText; author: string; role: LText }[];
  legal?: {
    legalName: string;
    controller: string;
    registration: string;
    privacyEmail: string;
    retention: LText;
    courts: LText;
    lastUpdated: string;
  };
}

/** Limits, shared by the editor and the server */
export const LANDING_LIMITS = { heroPhotos: 12, faq: 30, testimonials: 30 } as const;

export interface LandingContent {
  /** Sections not shown on the page */
  hidden?: LandingSection[];
  /** Numbers of the hero counters (missing = the built-in figures) */
  stats?: Partial<Record<LandingStat, number>>;
  /** Day of the next challenge (YYYY-MM-DD); the countdown hides without a future date */
  countdownDate?: string;
  /** Text overrides per language */
  text?: Partial<Record<LandingLang, Record<string, string>>>;
  media?: LandingMedia;
  site?: SiteInfo;
  updatedAt?: string;
  updatedBy?: string;
}
