import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { resolveSite, type Site } from '../../data/siteContent';
import { useLanguage, useT } from '../../i18n';
import { visitorMessages } from '../../i18n/messages/visitor';

/** The club's details (contact, address, FAQ…): the defaults with the changes made in Admin → Landing page */
export function useSite(): Site {
  const { landing } = useApp();
  return useMemo(() => resolveSite(landing.site), [landing.site]);
}

/** Texts of the public site: the default wording of `messages`, with the wording changed in Admin → Landing page winning */
export function useOverridableT<M extends { en: Record<string, string>; fr: Record<string, string>; ar: Record<string, string> }>(messages: M) {
  const { landing } = useApp();
  const { lang } = useLanguage();
  const tDefault = useT(messages);
  return ((key, vars) => {
    const custom = landing.text?.[lang]?.[key];
    return custom ? custom.replace(/\{(\w+)\}/g, (m: string, name: string) => (vars && name in vars ? String(vars[name]) : m)) : tDefault(key, vars);
  }) as typeof tDefault;
}

export const useLandingT = () => useOverridableT(visitorMessages);
