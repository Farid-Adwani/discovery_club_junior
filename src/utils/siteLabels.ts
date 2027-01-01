import type { Lang } from '../i18n';
import type { ClassText } from '../types';

/** The text typed for this language, else the person's usual name or title */
export const inLanguage = (text: ClassText | undefined, lang: Lang, fallback = '') => text?.[lang] || fallback;
