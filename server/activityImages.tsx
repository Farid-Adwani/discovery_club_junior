// The seven activity illustrations as standalone SVG files, for the classes' pictures (npm run seed:activities).
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AdvancedArt, ArduinoArt, Design3dArt, ElectronicsArt, GlobeArt, LegoArt, TrophyArt } from '../src/components/visitor/ActivityArt';

const ART: Record<number, { art: React.ReactNode; from: string; to: string }> = {
  1: { art: <LegoArt />, from: '#b5173a', to: '#8f1030' },
  2: { art: <ArduinoArt />, from: '#2f3478', to: '#1e2257' },
  3: { art: <ElectronicsArt />, from: '#0f8a7c', to: '#0a6a62' },
  4: { art: <Design3dArt />, from: '#6a45b5', to: '#4a2f8f' },
  5: { art: <AdvancedArt />, from: '#1a3a5a', to: '#122b45' },
  6: { art: <TrophyArt />, from: '#cf4a22', to: '#a8381a' },
  7: { art: <GlobeArt />, from: '#2f63b8', to: '#214b96' }
};

export function activitySvg(n: number): Buffer {
  const { art, from, to } = ART[n];
  const body = renderToStaticMarkup(
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 130" width="900" height="390" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="300" height="130" fill="url(#bg)" />
      {art}
    </svg>
  );
  return Buffer.from(body, 'utf8');
}
