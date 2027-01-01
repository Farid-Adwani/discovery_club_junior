export type UserRole = 'visitor' | 'admin' | 'trainer' | 'parent';

export type AppPage =
  | 'home'
  | 'visitor'
  | 'login'
  | 'register-parent'
  | 'admin'
  | 'trainer'
  | 'parent'
  | 'privacy'
  | 'terms'
  | 'museum'
  | 'courses'
  | 'events'
  | 'contact';

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  roles: UserRole[];
  photoURL?: string; // own profile photo (small JPEG data URL)
  birthDate?: string; // own date of birth, YYYY-MM-DD
  trainerId?: string;
  studentId?: string; // first child (kept for older accounts)
  studentIds?: string[]; // all children linked to this parent
  parentPhone?: string;
  childName?: string;
  /** Set when an admin opened this parent's account with "View as this parent" (the admin's name) */
  viewedBy?: string;
}

/** 'waitlist' = pending (shown as "Pending"); older 'active' records are read as 'accepted' */
export type StudentStatus = 'waitlist' | 'accepted';

export interface Student {
  id: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  parentUid?: string; // account of the parent who registered the child
  studentName: string;
  photoURL?: string; // Storage URL of a small square JPEG (resized in the browser, uploaded by the server)
  birthDate?: string; // YYYY-MM-DD; the age shown on the site is computed from it
  studentAge: number; // age when registered (only used when birthDate is missing, for older records)
  status: StudentStatus;
  registeredAt: string;
  groupIds: string[]; // a child can attend several classes
  standardMonthlyPrice: number;
  customMonthlyPrice?: number; // admin override
  /** 'scholarship' = free every month; 'paid'/'pending' mirror the current month's payment (see PaymentRecord) */
  paymentStatus: 'paid' | 'pending' | 'scholarship';
  notes?: string;
  photoConsent?: boolean; // the parent allows the club to publish photos of this child (asked at sign-up)
}

export type PaymentMethod = 'cash' | 'transfer' | 'cheque' | 'card' | 'other';
export type MonthlyPaymentStatus = 'paid' | 'partial' | 'pending' | 'scholarship';

/** What one child owes and paid for one month (`payments` collection, id = `${month}_${studentId}`). */
export interface PaymentRecord {
  id: string;
  studentId: string;
  month: string; // YYYY-MM
  amountDue: number; // DT, frozen when the record is saved (later price changes don't rewrite history)
  amountPaid: number; // DT
  status: MonthlyPaymentStatus; // derived from the amounts, except 'scholarship'
  method?: PaymentMethod;
  paidAt?: string; // YYYY-MM-DD
  note?: string;
  updatedAt: string; // ISO
  updatedBy?: string;
}

/** A person's name and title as the website shows them in each language; an empty one keeps the usual name or title */
export interface SiteLabels {
  nameI18n?: ClassText;
  titleI18n?: ClassText;
}

export interface Trainer extends SiteLabels {
  id: string;
  name: string;
  specialization: string;
  specialty?: string;
  email: string;
  phone: string;
  avatar: string;
  bio: string;
  birthDate?: string; // YYYY-MM-DD (only sent to admins and trainers)
  /** Kept off the public website (coaches section and class cards); everything else works as usual */
  hideOnSite?: boolean;
}

export type CashType = 'income' | 'expense';

/** A category of the club cash book. `system` ones are filled automatically (fees, shop, events) and can't be deleted. */
export interface CashCategory {
  id: string;
  name: string;
  type: CashType;
  color: string; // hex
  system?: 'tuition' | 'shop' | 'event';
  deletedAt?: string; // archived: kept so old entries still show their category
}

/**
 * A club event (competition, trip, workshop, camp…) children can be registered for.
 * Hidden events are drafts only the admin sees; visible ones are shown to parents.
 */
export interface ClubEvent {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string; // our upload; missing = the default event picture
  date: string; // YYYY-MM-DD, first day
  endDate?: string; // YYYY-MM-DD, last day of an event over several days
  startTime?: string; // HH:MM
  endTime?: string; // HH:MM
  location?: string;
  fee: number; // DT per child, 0 = free
  capacity?: number; // accepted children at most; missing = no limit
  registrationDeadline?: string; // YYYY-MM-DD, last day parents can register
  visible: boolean; // shown to parents
  registrationOpen: boolean; // parents can register (while visible, before the deadline and the event)
  publishedAt?: string; // first time it was made visible
  notifiedAt?: string; // admin only: last time every family was told about it
  createdAt: string;
  updatedAt?: string;
  /** Parents only: number of children already accepted (to show the places left) */
  acceptedCount?: number;
  /** Admin only: the event was deleted (kept so its payments still show in the cash book) */
  deletedAt?: string;
}

/** pending = asked by a parent, waiting for the club; waitlist = no place yet */
export const EVENT_REGISTRATION_STATUSES = ['pending', 'accepted', 'waitlist', 'refused', 'cancelled'] as const;
export type EventRegistrationStatus = (typeof EVENT_REGISTRATION_STATUSES)[number];
export type EventPaymentStatus = 'free' | 'paid' | 'partial' | 'unpaid';

/** One child registered for one event (`event_registrations`, id = `${eventId}_${studentId}`). */
export interface EventRegistration {
  id: string;
  eventId: string;
  studentId: string;
  studentName: string;
  parentName?: string;
  parentPhone?: string;
  status: EventRegistrationStatus;
  /** Who registered the child: the parent (from their space) or the club */
  source: 'parent' | 'admin';
  /** DT: the event's fee, or the custom amount (discount, free place) */
  amountDue: number;
  customFee?: number; // DT, set by the admin; missing = the event's fee
  amountPaid: number; // DT
  method?: PaymentMethod;
  paidAt?: string; // YYYY-MM-DD
  parentNote?: string; // written by the parent when registering
  adminNote?: string; // only the club sees it
  createdAt: string;
  updatedAt?: string;
  statusChangedAt?: string;
}

/** Money in or out of the club cash book, entered by an admin */
export interface CashEntry {
  id: string;
  type: CashType;
  amount: number; // DT, always positive
  date: string; // YYYY-MM-DD
  categoryId: string;
  label: string;
  note?: string;
  method?: PaymentMethod;
  createdAt: string;
  createdBy?: string;
}

/** A sign-in account as the admin sees it on the Team page (never the password) */
export interface AccountSummary {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'trainer' | 'parent';
  /** Club owner (ADMIN_EMAILS): always admin, can't be removed */
  owner: boolean;
  createdAt: string;
  phone?: string;
  photoURL?: string;
  trainerId?: string;
  children: { id: string; name: string }[];
}

/** An admin account's public side, for the team birthdays */
export interface AdminProfile extends SiteLabels {
  id: string;
  name: string;
  photoURL?: string;
  birthDate?: string;
  hideOnSite?: boolean;
}

/** An admin or worker as the public website shows them */
export interface SiteTeamMember extends SiteLabels {
  id: string;
  name: string;
  role: 'admin' | 'worker';
  jobTitle?: string;
  photoURL?: string;
}

/** Club team members who are not trainers (admins, office, cleaning, drivers…), mainly for birthdays. */
export interface StaffMember extends SiteLabels {
  id: string;
  name: string;
  role: 'admin' | 'worker';
  jobTitle?: string;
  birthDate: string; // YYYY-MM-DD
  photoURL?: string;
  hideOnSite?: boolean;
  createdAt: string;
}

/** Days a class can take place on, Monday first */
export const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type WeekDay = (typeof WEEK_DAYS)[number];

export interface Group {
  id: string;
  name: string;
  description?: string; // what the children do in this class, shown to parents and on the public site
  pricePerMonth: number; // a child's standard monthly price is the sum of their classes' prices
  trainerIds: string[]; // one or more trainers teach this class
  dayOfWeek: WeekDay;
  timeSlot: string;
  room: string;
  maxCapacity?: number; // missing = no limit on the number of children
  imageUrl?: string; // Storage URL (the browser uploads a resized data URL); missing = the default class picture (CLASS_DEFAULT_IMAGE)
  ageMin?: number; // ages the class is for, shown on the public site
  ageMax?: number;
  level?: GroupLevel;
  // The card of this class in the public Activities section (Admin → Classes); every text in the three languages
  onSite?: boolean; // shown on the public site
  siteOrder?: number; // position among the cards (lowest first)
  siteKind?: ActivityKind; // levels list, the wide advanced card, or a competition card
  nameI18n?: ClassText;
  descriptionI18n?: ClassText;
  tools?: ClassText; // "Tools used"
  tags?: ClassText; // short words separated by commas
  steps?: ClassStep[]; // the levels (or events / steps) listed on the card
  place?: ClassText; // where the class takes place; missing = the club in Manouba (CLASS_PLACES[0])
}

/** A text in the three languages; an empty language falls back to another one */
export type ClassText = { en: string; fr: string; ar: string };
export interface ClassStep {
  title: ClassText;
  detail?: ClassText; // shown when the visitor opens the step
}
/** The usual places of the classes, offered in the class form; any other one can be typed */
export const CLASS_PLACES: ClassText[] = [
  { en: 'Discovery Club Junior Manouba', fr: 'Discovery Club Junior Manouba', ar: 'Discovery Club Junior منوبة' },
  { en: 'City of Sciences, Tunis', fr: 'Cité des Sciences, Tunis', ar: 'مدينة العلوم، تونس' }
];
export const ACTIVITY_KINDS = ['levels', 'advanced', 'national', 'international'] as const;
export type ActivityKind = (typeof ACTIVITY_KINDS)[number];

export const GROUP_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
export type GroupLevel = (typeof GROUP_LEVELS)[number];

/** Picture shown for a class that has no image of its own */
export const CLASS_DEFAULT_IMAGE = '/photos/class_default.svg';

export interface StudentAttendanceRecord {
  studentId: string;
  status: 'present' | 'absent' | 'late' | 'unmarked';
  rating?: number; // mark out of 20; missing = not rated (e.g. absent)
  ratedBy?: string; // trainer who gave the mark
  ratedAt?: string; // when the mark was saved (YYYY-MM-DD HH:MM)
  pedagogicalRemark?: string;
  remarks?: string;
}

export interface SessionRecord {
  id: string;
  groupId: string;
  date: string;
  weekNumber: number;
  topicTaught: string;
  isSyllabusValidated: boolean;
  validatedAt?: string;
  trainerNotes?: string;
  records: Record<string, StudentAttendanceRecord>; // studentId -> record
  /** Children from other classes who came to this session (make-up); their line is in `records` */
  extraStudentIds?: string[];
  /** People without a student record (trial, visitor), added by hand; only the club team sees them */
  guests?: SessionGuest[];
  updatedAt?: string; // ISO
  updatedBy?: string; // name of who saved it
}

export interface SessionGuest {
  id: string;
  name: string;
  phone?: string;
  status: StudentAttendanceRecord['status'];
  remarks?: string;
}

export type ProductCategory = 'tshirt' | 'hoodie' | 'jacket' | 'hat' | 'bag' | 'other';

/** Club merchandise. Parents and visitors only see products the admin has activated. */
export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number; // DT
  imageUrl: string; // URL or small resized data URL
  sizes: string[]; // e.g. ['8-10Y', 'S', 'M']; empty = one size
  stock: Record<string, number>; // size (or 'ONE') -> units in the warehouse
  isActive: boolean; // on sale
  createdAt: string;
}

/** A parent's order for one product (stored in `hoodie_distributions` for older data). */
export interface ProductOrder {
  id: string;
  productId?: string; // missing on orders placed before the shop supported several products
  productName?: string;
  studentId: string;
  studentName: string;
  parentName: string;
  size: string;
  isPersonalized?: boolean; // legacy embroidery option
  personalizedText?: string;
  /** ready and picked_up hold one unit of stock; requested and cancelled don't */
  status: 'requested' | 'ready' | 'picked_up' | 'cancelled';
  requestedAt: string; // YYYY-MM-DD
  createdAt?: string; // exact time (ISO), missing on older orders
  pickedUpAt?: string;
  price: number;
}

export type ScheduleItemKind = 'course' | 'event' | 'meeting' | 'other' | 'cancellation';

/**
 * Something the admin added to (or removed from) one or more students' weekly schedule.
 * Regular classes come from Group.dayOfWeek/timeSlot; a 'cancellation' skips one class (groupId) on one date.
 */
export interface ScheduleItem {
  id: string;
  studentIds: string[];
  /** Coaches it is for (meetings, trainings…); shown in their week schedule. Only the club team sees it. */
  trainerIds?: string[];
  kind: ScheduleItemKind;
  title: string; // '' for a cancellation
  recurrence: 'once' | 'weekly';
  date: string; // YYYY-MM-DD: the day (once) or the first day (weekly, repeats on that weekday)
  startTime: string; // HH:MM ('' for a cancellation)
  endTime: string;
  location?: string;
  notes?: string;
  groupId?: string; // cancellation only
  createdAt: string;
}

export interface MaterialRequest {
  id: string;
  trainerId: string;
  trainerName: string;
  groupId: string;
  groupName: string;
  itemsNeeded: string;
  quantity: string;
  urgency: 'low' | 'medium' | 'urgent';
  status: 'pending' | 'approved' | 'delivered' | 'refused';
  requestedAt: string;
  sessionDate: string;
  /** The stock item asked for (missing = typed by hand) */
  stockItemId?: string;
  /** Units taken from the stock when it was delivered (given back if it goes back to pending/approved) */
  stockDeducted?: number;
  /** Conversation between the coach and the office about this request */
  comments?: RequestComment[];
  /** When the status last changed (ISO) */
  statusChangedAt?: string;
}

export interface RequestComment {
  id: string;
  authorName: string;
  /** Account that wrote it (older messages have none) */
  authorId?: string;
  role: 'admin' | 'trainer';
  text: string;
  at: string; // ISO
}

export type StockStatus = 'available' | 'in_use' | 'maintenance' | 'broken' | 'lost';

export interface StockCategory {
  id: string;
  name: string;
  color: string; // hex
  deletedAt?: string;
}

/** A place where things are kept (Lab A, cupboard 3…) */
export interface StockLocation {
  id: string;
  name: string;
  deletedAt?: string;
}

/** Club equipment. Trainers only see items that are not hidden from them (and not where they are). */
export interface StockItem {
  id: string;
  name: string;
  reference?: string; // model, SKU…
  categoryId?: string;
  locationId?: string;
  /** Old items only: one state for all the pieces. Replaced by `units`. */
  status?: StockStatus;
  /** Total number of pieces */
  quantity: number;
  /** Pieces that are not available, by state; the rest of `quantity` is available (see utils/stock.ts) */
  units?: Partial<Record<Exclude<StockStatus, 'available'>, number>>;
  unit?: string; // pcs, m, kits…
  minQuantity?: number; // low-stock alert below or at this
  imageUrl?: string;
  notes?: string;
  hiddenFromTrainers?: boolean;
  createdAt: string;
  updatedAt?: string;
}

/** Every change of a stock quantity */
export interface StockMovement {
  id: string;
  itemId: string;
  delta: number;
  reason: 'adjust' | 'request' | 'request_undo' | 'created';
  requestId?: string;
  note?: string;
  at: string;
  by: string;
}

