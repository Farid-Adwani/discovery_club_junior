import React from 'react';
import { useLanguage } from '../../i18n';
import { useOverridableT } from '../common/siteHooks';
import { activitiesMessages } from '../../i18n/messages/activities';
import { Reveal } from './RoboticsArt';

type Key = keyof (typeof activitiesMessages)['en'];

/** Colours of the four tracks and of the opportunities */
const TRACK = {
  lego: { ink: '#c11e3d', fill: '#fdeaee' },
  arduino: { ink: '#2f63b8', fill: '#e8f0fc' },
  electronics: { ink: '#0f8a7c', fill: '#e3f5f2' },
  mechanics: { ink: '#6a45b5', fill: '#efe9fa' }
} as const;
const GOLD = { ink: '#b8791a', fill: '#fff4d9' };
const NAVY = { ink: '#1e2a47', fill: '#e9edf5' };
const LINE = '#8b8196';

const LEVEL_X = [140, 262, 384];
const ROWS = [
  { id: 'lego', key: 'trLego', y: 35 },
  { id: 'arduino', key: 'trArduino', y: 150 },
  { id: 'electronics', key: 'trElectronics', y: 250 },
  { id: 'mechanics', key: 'trMechanics', y: 365 }
] as const;
const BW = 108;
const BH = 50;

/** Arrow head at the end of a path (marker per colour) */
const Defs: React.FC = () => (
  <defs>
    {Object.entries({ grey: LINE, lego: TRACK.lego.ink, arduino: TRACK.arduino.ink, electronics: TRACK.electronics.ink, mechanics: TRACK.mechanics.ink, gold: GOLD.ink, navy: NAVY.ink }).map(([id, c]) => (
      <marker key={id} id={`ah-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 10 5 0 10z" fill={c} />
      </marker>
    ))}
  </defs>
);

const Line: React.FC<{ d: string; color: string; head?: string; dashed?: boolean }> = ({ d, color, head, dashed }) => (
  <path d={d} fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? '5 5' : undefined} markerEnd={head ? `url(#ah-${head})` : undefined} />
);

/** Font size that keeps a line inside `maxW` (longer French and Arabic wordings get smaller text) */
const fit = (text: string, size: number, maxW: number) => Math.max(9, Math.min(size, maxW / (Math.max(text.length, 1) * 0.58)));

const Box: React.FC<{ x: number; y: number; w: number; h: number; ink: string; fill: string; lines: { text: string; bold?: boolean; small?: boolean }[]; strong?: boolean }> = ({ x, y, w, h, ink, fill, lines, strong }) => {
  const step = 17;
  const top = y + h / 2 - ((lines.length - 1) * step) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} stroke={ink} strokeWidth={strong ? 2.6 : 2} />
      {lines.map((l, i) => (
        <text key={i} x={x + w / 2} y={top + i * step} textAnchor="middle" dominantBaseline="central" fill={l.bold ? ink : '#3d3545'} fontSize={fit(l.text, l.small ? 12.5 : 14.5, w - 14)} fontWeight={l.bold ? 700 : 500}>
          {l.text}
        </text>
      ))}
    </g>
  );
};

const ColHead: React.FC<{ x: number; text: string }> = ({ x, text }) => (
  <text x={x} y="14" textAnchor="middle" fill="#8f1030" fontSize="13" fontWeight="800" letterSpacing="1.2">
    {text.toUpperCase()}
  </text>
);

/** Learning paths: which levels lead to which competitions, drawn as a flow from left to right */
export const PathsDiagram: React.FC = () => {
  const t = useOverridableT(activitiesMessages);
  const { lang } = useLanguage();
  // In Arabic the "+" stays at the start of the line (right side) thanks to a right-to-left isolate
  const plus = (x: string) => (lang === 'ar' ? `\u2067+ ${x}\u2069` : `+ ${x}`);
  const tk = (k: string) => t(k as Key);
  const lvl = (track: string, n: number) => t('pathsLevelOf', { track: tk(track), n });

  return (
    <Reveal y={20}>
      <div id="paths" className="scroll-mt-24 rounded-[28px] bg-white soft-shadow p-5 sm:p-8 space-y-6">
        <div className="max-w-3xl space-y-1.5">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-heading">{t('progTitle')}</h3>
          <p className="text-sm text-muted leading-relaxed">{t('progText')}</p>
        </div>

        <div className="overflow-x-auto -mx-2 px-2" dir="ltr">
          <svg viewBox="0 0 1230 470" className="min-w-[1020px] w-full h-auto" role="img" aria-label={t('progTitle')} fontFamily="inherit">
            <Defs />
            {/* column titles */}
            <ColHead x={310} text={t('pathsColBuild')} />
            <ColHead x={625} text={t('pathsColRequired')} />
            <ColHead x={890} text={t('pathsColNext')} />
            {LEVEL_X.map((x, i) => (
              <text key={x} x={x + BW / 2} y="30" textAnchor="middle" fill="#7a7086" fontSize="11.5" fontWeight="700">
                {t('progLevel', { n: i + 1 }).toUpperCase()}
              </text>
            ))}

            {/* start */}
            <rect x="0" y="195" width="104" height="62" rx="12" fill="#fff" stroke="#2e2430" strokeWidth="2.2" />
            <text x="52" y="217" textAnchor="middle" fill="#2e2430" fontSize="14.5" fontWeight="800">{t('pathsStart')}</text>
            {(() => {
              const w = t('pathsStartSub').split(' ');
              const mid = Math.ceil(w.length / 2);
              return [w.slice(0, mid).join(' '), w.slice(mid).join(' ')].map((l, i) => (
                <text key={i} x="52" y={236 + i * 13} textAnchor="middle" fill="#7a7086" fontSize="10.5">
                  {l}
                </text>
              ));
            })()}
            <Line d="M104 226 H120 M120 60 V390" color="#2e2430" />
            {ROWS.map((r) => (
              <Line key={r.id} d={`M120 ${r.y + 25} H${LEVEL_X[0] - 2}`} color={TRACK[r.id].ink} head={r.id} />
            ))}

            {/* the three levels of each track */}
            {ROWS.map((r) => (
              <g key={r.id}>
                {LEVEL_X.map((x, i) => (
                  <React.Fragment key={x}>
                    <Box x={x} y={r.y} w={BW} h={BH} ink={TRACK[r.id].ink} fill={TRACK[r.id].fill} lines={[{ text: tk(r.key), bold: true }, { text: t('progLevel', { n: i + 1 }), small: true }]} />
                    {i < 2 && <Line d={`M${x + BW} ${r.y + 25} H${LEVEL_X[i + 1] - 2}`} color={TRACK[r.id].ink} head={r.id} />}
                  </React.Fragment>
                ))}
              </g>
            ))}

            {/* a LEGO child who has done Level 2 can go on with Arduino Level 2 */}
            <Line d={`M${LEVEL_X[1] + BW / 2} ${35 + BH} V148`} color={TRACK.lego.ink} head="lego" />

            {/* combinations of levels */}
            <Box x={530} y={143} w={190} h={64} ink={TRACK.arduino.ink} fill="#fff" lines={[{ text: t('pathsBoth'), small: true }, { text: lvl('trArduino', 3), bold: true }, { text: plus(lvl('trElectronics', 2)), bold: true }]} />
            <Box x={530} y={233} w={190} h={64} ink={TRACK.electronics.ink} fill="#fff" lines={[{ text: t('pathsBoth'), small: true }, { text: lvl('trArduino', 3), bold: true }, { text: plus(lvl('trElectronics', 3)), bold: true }]} />
            <Box x={530} y={318} w={190} h={64} ink={TRACK.mechanics.ink} fill="#fff" lines={[{ text: t('pathsBoth'), small: true }, { text: lvl('trElectronics', 1), bold: true }, { text: plus(lvl('trMechanics', 1)), bold: true }]} />

            {/* Arduino 3 -> both combinations, Electronics 2 -> first, Electronics 3 -> second */}
            <Line d={`M${LEVEL_X[2] + BW} 175 H530`} color={TRACK.arduino.ink} head="arduino" />
            <Line d={`M510 175 V250 H530`} color={TRACK.arduino.ink} head="arduino" />
            <Line d={`M${LEVEL_X[1] + BW / 2} 250 V224 H575 V209`} color={TRACK.electronics.ink} head="electronics" />
            <Line d={`M${LEVEL_X[2] + BW} 275 H530`} color={TRACK.electronics.ink} head="electronics" />
            {/* Electronics 1 and Mechanics 1 -> third combination */}
            <Line d={`M${LEVEL_X[0] + BW / 2} 300 V337 H530`} color={TRACK.electronics.ink} head="electronics" />
            <Line d={`M${LEVEL_X[0] + BW / 2} 415 V442 H575 V384`} color={TRACK.mechanics.ink} head="mechanics" />

            {/* opportunities */}
            <Line d={`M${LEVEL_X[2] + BW} 60 H788`} color={TRACK.lego.ink} head="lego" />
            <Box x={790} y={35} w={195} h={50} ink={GOLD.ink} fill={GOLD.fill} strong lines={[{ text: t('oNational'), bold: true }, { text: t('oNationalLego'), small: true }]} />

            <Line d="M720 175 H788" color={NAVY.ink} head="navy" />
            <Box x={790} y={143} w={195} h={64} ink={NAVY.ink} fill={NAVY.fill} strong lines={[{ text: t('oAI'), bold: true }, { text: t('oAISub'), small: true }]} />

            <Line d="M720 265 H788" color={TRACK.mechanics.ink} head="mechanics" />
            <Box x={790} y={233} w={195} h={64} ink={TRACK.mechanics.ink} fill={TRACK.mechanics.fill} strong lines={[{ text: t('oAdv'), bold: true }, { text: t('oAdvSub'), small: true }]} />

            <Line d="M755 265 V332 H788" color={GOLD.ink} head="gold" />
            <Line d="M720 360 H788" color={GOLD.ink} head="gold" />
            <Box x={790} y={318} w={195} h={74} ink={GOLD.ink} fill={GOLD.fill} strong lines={[{ text: t('oNational'), bold: true }, { text: t('oNationalStd'), small: true }, { text: t('oEither'), bold: true, small: true }]} />

            <Line d="M985 265 H1018" color={GOLD.ink} head="gold" />
            <Box x={1020} y={225} w={205} h={80} ink={GOLD.ink} fill={GOLD.fill} strong lines={[{ text: t('oIntl'), bold: true }, { text: t('oIntlSub'), small: true, bold: true }]} />
            {(() => {
              const w = t('oIntlNote').split(' ');
              const mid = Math.ceil(w.length / 2);
              return [w.slice(0, mid).join(' '), w.slice(mid).join(' ')].map((l, i) => (
                <text key={i} x="1122" y={328 + i * 14} textAnchor="middle" fill="#7a7086" fontSize={fit(l, 11.5, 205)}>
                  {l}
                </text>
              ));
            })()}
          </svg>
        </div>
        <p className="text-xs text-muted">{t('pathsFollow')}</p>

        {/* the same thing in words */}
        <div className="space-y-3">
          <h4 className="font-display text-xl sm:text-2xl font-semibold text-brand">{t('pathsNextTitle')}</h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { goal: 'goLego', need: ['needLego'], c: TRACK.lego },
              { goal: 'goStd', need: ['needStd1', 'needStd2'], c: GOLD },
              { goal: 'goAI', need: ['needAI'], c: NAVY },
              { goal: 'goAdv', need: ['needAdv'], c: TRACK.mechanics },
              { goal: 'goIntl', need: ['needIntl'], c: GOLD }
            ].map((r) => (
              <li key={r.goal} className="rounded-2xl p-4" style={{ background: r.c.fill, borderInlineStart: `5px solid ${r.c.ink}` }}>
                <p className="text-sm font-bold text-heading">{tk(r.goal)}</p>
                {r.need.map((n) => (
                  <p key={n} className="text-sm text-muted leading-relaxed">
                    {tk(n)}
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
};
