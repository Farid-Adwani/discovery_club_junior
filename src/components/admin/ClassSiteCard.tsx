import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ACTIVITY_KINDS, CLASS_PLACES, type ActivityKind, type ClassStep, type ClassText, type Group } from '../../types';
import { useT } from '../../i18n';
import { classesMessages } from '../../i18n/messages/classes';

const LANGS = ['en', 'fr', 'ar'] as const;
type Lang = (typeof LANGS)[number];
const EMPTY: ClassText = { en: '', fr: '', ar: '' };

type CardFields = Pick<Group, 'onSite' | 'siteOrder' | 'siteKind' | 'nameI18n' | 'descriptionI18n' | 'tools' | 'tags' | 'steps' | 'place'>;

/**
 * "Public website card" part of the class form: everything the Activities section of the website shows for this class
 * (the picture is the class picture above). Texts are typed in the three languages, one language tab at a time.
 */
export const ClassSiteCard: React.FC<{
  value: CardFields;
  onChange: (patch: Partial<CardFields>) => void;
  inputCls: string;
}> = ({ value, onChange, inputCls }) => {
  const t = useT(classesMessages);
  const [lang, setLang] = useState<Lang>('en');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const setText = (key: 'nameI18n' | 'descriptionI18n' | 'tools' | 'tags' | 'place', v: string) => onChange({ [key]: { ...EMPTY, ...value[key], [lang]: v } });
  const steps = value.steps || [];
  const setStep = (i: number, field: 'title' | 'detail', v: string) =>
    onChange({ steps: steps.map((s, j) => (j === i ? { ...s, [field]: { ...EMPTY, ...s[field], [lang]: v } } : s)) });

  return (
    <div className="rounded-2xl border-2 border-slate-200 p-3.5 space-y-3">
      <div>
        <label className="flex items-center gap-2 font-black text-slate-800 cursor-pointer">
          <input type="checkbox" checked={!!value.onSite} onChange={(e) => onChange({ onSite: e.target.checked || undefined })} className="w-4 h-4 accent-sky-600" />
          {t('siteCard')} · {t('onSite')}
        </label>
        <p className="mt-1 text-[11px] font-semibold text-slate-400">{t('siteCardHint')}</p>
      </div>

      {value.onSite && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block mb-1">{t('siteKind')}</label>
              <select value={value.siteKind || 'levels'} onChange={(e) => onChange({ siteKind: e.target.value as ActivityKind })} className={inputCls}>
                {ACTIVITY_KINDS.map((k) => (
                  <option key={k} value={k}>
                    {t(`kind_${k}`)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-1">{t('siteOrder')}</label>
              <input type="number" min={1} max={99} value={value.siteOrder ?? ''} onChange={(e) => onChange({ siteOrder: e.target.value ? Number(e.target.value) : undefined })} className={inputCls} />
            </div>
          </div>

          <div className="flex gap-1.5" role="tablist">
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                role="tab"
                aria-selected={lang === l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-black uppercase cursor-pointer border-2 ${lang === l ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-200 text-slate-500'}`}
              >
                {l}
              </button>
            ))}
          </div>

          <div>
            <label className="block mb-1">{t('siteName')}</label>
            <input dir={dir} maxLength={120} value={value.nameI18n?.[lang] || ''} onChange={(e) => setText('nameI18n', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block mb-1">{t('sitePlace')}</label>
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {CLASS_PLACES.map((p) => {
                const on = (value.place || CLASS_PLACES[0]).en === p.en;
                return (
                  <button
                    key={p.en}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onChange({ place: { ...p } })}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-black cursor-pointer border-2 ${on ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-200 text-slate-500'}`}
                  >
                    {p[lang]}
                  </button>
                );
              })}
            </div>
            <input dir={dir} maxLength={120} placeholder={CLASS_PLACES[0][lang]} value={value.place?.[lang] || ''} onChange={(e) => setText('place', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block mb-1">{t('siteDescription')}</label>
            <textarea dir={dir} rows={3} maxLength={1000} value={value.descriptionI18n?.[lang] || ''} onChange={(e) => setText('descriptionI18n', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block mb-1">{t('siteTools')}</label>
            <textarea dir={dir} rows={2} maxLength={500} value={value.tools?.[lang] || ''} onChange={(e) => setText('tools', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block mb-1">{t('siteTags')}</label>
            <input dir={dir} maxLength={200} value={value.tags?.[lang] || ''} onChange={(e) => setText('tags', e.target.value)} className={inputCls} />
          </div>

          <div className="space-y-2">
            <label className="block">{t('siteSteps')}</label>
            {steps.map((s: ClassStep, i) => (
              <div key={i} className="rounded-xl bg-slate-50 p-2.5 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center w-5 h-5 rounded-full bg-sky-100 text-[10px] font-black text-sky-700 shrink-0">{i + 1}</span>
                  <input dir={dir} maxLength={200} placeholder={t('siteStepTitle')} value={s.title[lang] || ''} onChange={(e) => setStep(i, 'title', e.target.value)} className={inputCls} />
                  <button type="button" onClick={() => onChange({ steps: steps.filter((_, j) => j !== i) })} title={t('siteRemoveStep')} aria-label={t('siteRemoveStep')} className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea dir={dir} rows={2} maxLength={1000} placeholder={t('siteStepDetail')} value={s.detail?.[lang] || ''} onChange={(e) => setStep(i, 'detail', e.target.value)} className={inputCls} />
              </div>
            ))}
            {steps.length < 12 && (
              <button type="button" onClick={() => onChange({ steps: [...steps, { title: { ...EMPTY }, detail: { ...EMPTY } }] })} className="inline-flex items-center gap-1.5 px-3 py-1.5 btn-duo-secondary text-xs font-bold cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> {t('siteAddStep')}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};
