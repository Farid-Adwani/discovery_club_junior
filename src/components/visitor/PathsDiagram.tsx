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

type Pt = [number, number];

/** Arrow head at the end of a path (marker per colour), soft card shadow, gold card gradient */
const Defs: React.FC = () => (
  <defs>
    {Object.entries({ grey: LINE, lego: TRACK.lego.ink, arduino: TRACK.arduino.ink, electronics: TRACK.electronics.ink, mechanics: TRACK.mechanics.ink, gold: GOLD.ink, navy: NAVY.ink, dark: '#2a1f2d' }).map(([id, c]) => (
      <marker key={id} id={`ah-${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1 9 5 1 9z" fill={c} stroke={c} strokeWidth="1.2" strokeLinejoin="round" />
      </marker>
    ))}
    <filter id="card-shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#3a2430" floodOpacity="0.13" />
    </filter>
    <linearGradient id="gold-fill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff8e6" />
      <stop offset="1" stopColor="#ffe9b4" />
    </linearGradient>
  </defs>
);

/** A path through points with rounded corners (radius r) */
const roundedPath = (pts: Pt[], r = 10) => {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    const [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(cx - px, cy - py);
    const l2 = Math.hypot(nx - cx, ny - cy);
    const k = Math.min(r, l1 / 2, l2 / 2);
    d += ` L${cx - ((cx - px) / l1) * k} ${cy - ((cy - py) / l1) * k} Q${cx} ${cy} ${cx + ((nx - cx) / l2) * k} ${cy + ((ny - cy) / l2) * k}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return `${d} L${lx} ${ly}`;
};

const Line: React.FC<{ pts: Pt[]; color: string; head?: string; dashed?: boolean }> = ({ pts, color, head, dashed }) => (
  <path d={roundedPath(pts)} fill="none" stroke={color} strokeOpacity="0.85" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? '5 5' : undefined} markerEnd={head ? `url(#ah-${head})` : undefined} />
);

/** Font size that keeps a line inside `maxW` (longer French and Arabic wordings get smaller text) */
const fit = (text: string, size: number, maxW: number) => Math.max(9, Math.min(size, maxW / (Math.max(text.length, 1) * 0.58)));

/** A card: white (or tinted) with a soft shadow, a small coloured tab on top and, for a level, three dots showing how far along the track it is */
const Box: React.FC<{ x: number; y: number; w: number; h: number; ink: string; fill: string; lines: { text: string; bold?: boolean; small?: boolean }[]; strong?: boolean; level?: number }> = ({ x, y, w, h, ink, fill, lines, strong, level }) => {
  const step = 17;
  const top = y + h / 2 - ((lines.length - 1) * step) / 2 - (level ? 3 : 0);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="14" fill={fill} stroke={ink} strokeOpacity={strong ? 0.9 : 0.4} strokeWidth={strong ? 2 : 1.5} filter="url(#card-shadow)" />
      <rect x={x + w / 2 - 15} y={y - 2.5} width="30" height="5" rx="2.5" fill={ink} />
      {level !== undefined &&
        [1, 2, 3].map((n) => <circle key={n} cx={x + w / 2 + (n - 2) * 9} cy={y + h - 8} r="2.5" fill={n <= level ? ink : 'none'} stroke={ink} strokeOpacity={n <= level ? 1 : 0.4} strokeWidth="1.2" />)}
      {lines.map((l, i) => (
        <text key={i} x={x + w / 2} y={top + i * step} textAnchor="middle" dominantBaseline="central" fill={l.bold ? ink : '#4a4150'} fontSize={fit(l.text, l.small ? 12.5 : 15, w - 16)} fontWeight={l.bold ? 700 : 500}>
          {l.text}
        </text>
      ))}
    </g>
  );
};

/** Title of a column, shrunk to fit its zone */
const ColHead: React.FC<{ x: number; text: string; w: number }> = ({ x, text, w }) => (
  <text x={x} y="12" textAnchor="middle" fill="#8f1030" fontSize={Math.min(12.5, (w - 16) / (text.length * 0.66))} fontWeight="800" letterSpacing="1">
    {text.toUpperCase()}
  </text>
);

/** Learning paths: which levels lead to which competitions, drawn as a flow from left to right */
export const PathsDiagram: React.FC = () => {
  const t = useOverridableT(activitiesMessages);
  const { lang } = useLanguage();
  // In Arabic the "+" stays at the start of the line (right side) thanks to a right-to-left isolate
  const plus = (x: string) => (lang === 'ar' ? `⁧+ ${x}⁩` : `+ ${x}`);
  const tk = (k: string) => t(k as Key);
  const lvl = (track: string, n: number) => t('pathsLevelOf', { track: tk(track), n });
  const mid = LEVEL_X[0] + BW / 2;

  return (
    <Reveal y={20}>
      <div id="paths" className="scroll-mt-24 rounded-[28px] bg-white soft-shadow p-5 sm:p-8 space-y-6">
        <div className="max-w-3xl space-y-1.5">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-heading">{t('progTitle')}</h3>
          <p className="text-sm text-muted leading-relaxed">{t('progText')}</p>
        </div>

        <div className="overflow-x-auto -mx-2 px-2" dir="ltr">
          <svg viewBox="0 0 1230 500" className="min-w-[1020px] w-full h-auto" role="img" aria-label={t('progTitle')} fontFamily="inherit">
            <Defs />
            {/* the three zones: learn the basics / finish the required training / what comes next */}
            <rect x="122" y="0" width="402" height="486" rx="22" fill="#fbf6f3" />
            <rect x="534" y="0" width="212" height="486" rx="22" fill="#f8f3f6" />
            <rect x="768" y="0" width="462" height="486" rx="22" fill="#fdf8ec" />

            <g transform="translate(0 24)">
              <ColHead x={323} w={402} text={t('pathsColBuild')} />
              <ColHead x={640} w={212} text={t('pathsColRequired')} />
              <ColHead x={999} w={462} text={t('pathsColNext')} />
              {/* a soft lane behind each track */}
              {ROWS.map((r) => (
                <rect key={r.id} x="130" y={r.y - 7} width="386" height={BH + 14} rx="16" fill={TRACK[r.id].ink} opacity="0.07" />
              ))}

              {/* start */}
              <rect x="0" y="195" width="104" height="62" rx="31" fill="#2a1f2d" filter="url(#card-shadow)" />
              <text x="52" y="218" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">{t('pathsStart')}</text>
              {(() => {
                const w = t('pathsStartSub').split(' ');
                const half = Math.ceil(w.length / 2);
                return [w.slice(0, half).join(' '), w.slice(half).join(' ')].map((l, i) => (
                  <text key={i} x="52" y={235 + i * 12} textAnchor="middle" fill="#d9d0de" fontSize={fit(l, 10.5, 84)}>
                    {l}
                  </text>
                ));
              })()}
              <Line pts={[[104, 226], [120, 226]]} color="#2a1f2d" />
              <Line pts={[[120, 60], [120, 390]]} color="#2a1f2d" />
              {ROWS.map((r) => (
                <Line key={r.id} pts={[[120, r.y + 25], [LEVEL_X[0] - 3, r.y + 25]]} color={TRACK[r.id].ink} head={r.id} />
              ))}

              {/* the three levels of each track */}
              {ROWS.map((r) => (
                <g key={r.id}>
                  {LEVEL_X.map((x, i) => (
                    <React.Fragment key={x}>
                      <Box x={x} y={r.y} w={BW} h={BH} ink={TRACK[r.id].ink} fill="#fff" level={i + 1} lines={[{ text: tk(r.key), bold: true }, { text: t('progLevel', { n: i + 1 }), small: true }]} />
                      {i < 2 && <Line pts={[[x + BW, r.y + 25], [LEVEL_X[i + 1] - 3, r.y + 25]]} color={TRACK[r.id].ink} head={r.id} />}
                    </React.Fragment>
                  ))}
                </g>
              ))}

              {/* a LEGO child who has done Level 2 can go on with Arduino Level 2 */}
              <Line pts={[[LEVEL_X[1] + BW / 2, 35 + BH], [LEVEL_X[1] + BW / 2, 147]]} color={TRACK.lego.ink} head="lego" />

              {/* combinations of levels */}
              <Box x={544} y={143} w={192} h={64} ink={TRACK.arduino.ink} fill="#fff" lines={[{ text: t('pathsBoth'), small: true }, { text: lvl('trArduino', 3), bold: true }, { text: plus(lvl('trElectronics', 2)), bold: true }]} />
              <Box x={544} y={233} w={192} h={64} ink={TRACK.electronics.ink} fill="#fff" lines={[{ text: t('pathsBoth'), small: true }, { text: lvl('trArduino', 3), bold: true }, { text: plus(lvl('trElectronics', 3)), bold: true }]} />
              <Box x={544} y={318} w={192} h={64} ink={TRACK.mechanics.ink} fill="#fff" lines={[{ text: t('pathsBoth'), small: true }, { text: lvl('trElectronics', 1), bold: true }, { text: plus(lvl('trMechanics', 1)), bold: true }]} />

              {/* Arduino 3 -> both combinations, Electronics 2 -> first, Electronics 3 -> second */}
              <Line pts={[[LEVEL_X[2] + BW, 175], [541, 175]]} color={TRACK.arduino.ink} head="arduino" />
              <Line pts={[[528, 175], [528, 250], [541, 250]]} color={TRACK.arduino.ink} head="arduino" />
              <Line pts={[[LEVEL_X[1] + BW / 2, 250], [LEVEL_X[1] + BW / 2, 226], [590, 226], [590, 210]]} color={TRACK.electronics.ink} head="electronics" />
              <Line pts={[[LEVEL_X[2] + BW, 275], [541, 275]]} color={TRACK.electronics.ink} head="electronics" />
              {/* Electronics 1 and Mechanics 1 -> third combination */}
              <Line pts={[[mid, 300], [mid, 337], [541, 337]]} color={TRACK.electronics.ink} head="electronics" />
              <Line pts={[[mid, 415], [mid, 446], [640, 446], [640, 386]]} color={TRACK.mechanics.ink} head="mechanics" />

              {/* opportunities */}
              <Line pts={[[LEVEL_X[2] + BW, 60], [786, 60]]} color={TRACK.lego.ink} head="lego" />
              <Box x={790} y={35} w={195} h={50} ink={GOLD.ink} fill="url(#gold-fill)" strong lines={[{ text: t('oNational'), bold: true }, { text: t('oNationalLego'), small: true }]} />

              <Line pts={[[736, 175], [786, 175]]} color={NAVY.ink} head="navy" />
              <Box x={790} y={143} w={195} h={64} ink={NAVY.ink} fill={NAVY.fill} strong lines={[{ text: t('oAI'), bold: true }, { text: t('oAISub'), small: true }]} />

              <Line pts={[[736, 265], [786, 265]]} color={TRACK.mechanics.ink} head="mechanics" />
              <Box x={790} y={233} w={195} h={64} ink={TRACK.mechanics.ink} fill={TRACK.mechanics.fill} strong lines={[{ text: t('oAdv'), bold: true }, { text: t('oAdvSub'), small: true }]} />

              <Line pts={[[760, 265], [760, 332], [786, 332]]} color={GOLD.ink} head="gold" />
              <Line pts={[[736, 360], [786, 360]]} color={GOLD.ink} head="gold" />
              <Box x={790} y={318} w={195} h={74} ink={GOLD.ink} fill="url(#gold-fill)" strong lines={[{ text: t('oNational'), bold: true }, { text: t('oNationalStd'), small: true }, { text: t('oEither'), bold: true, small: true }]} />

              <Line pts={[[985, 265], [1017, 265]]} color={GOLD.ink} head="gold" />
              <Box x={1020} y={225} w={205} h={80} ink={GOLD.ink} fill="url(#gold-fill)" strong lines={[{ text: t('oIntl'), bold: true }, { text: t('oIntlSub'), small: true, bold: true }]} />
              {(() => {
                const w = t('oIntlNote').split(' ');
                const half = Math.ceil(w.length / 2);
                return [w.slice(0, half).join(' '), w.slice(half).join(' ')].map((l, i) => (
                  <text key={i} x="1122" y={330 + i * 14} textAnchor="middle" fill="#7a7086" fontSize={fit(l, 11.5, 205)}>
                    {l}
                  </text>
                ));
              })()}
            </g>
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
