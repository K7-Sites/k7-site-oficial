// Ilustrações próprias (SVG) dos cards de serviço da home. Não usam fotos de
// projetos de clientes nem imagens de terceiros: são desenhos com a paleta K7.

import type { ReactNode } from "react";

const C = { blue: "#1565FF", dark: "#07379B", cyan: "#00A8FF", silver: "#D9DDE3", gray: "#9CA1A8", ink: "#0d1424", panel: "#111a2e", line: "#24304a" };

function Frame({ id, children }: { id: string; children: ReactNode }) {
  return <svg className="k7h-art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id={id + "-bg"} cx="78%" cy="10%" r="95%"><stop offset="0" stopColor={C.dark} /><stop offset=".55" stopColor="#0a1122" /><stop offset="1" stopColor="#08090B" /></radialGradient>
      <linearGradient id={id + "-btn"} x1="0" x2="1"><stop offset="0" stopColor={C.blue} /><stop offset="1" stopColor={C.cyan} /></linearGradient>
      <pattern id={id + "-grid"} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#ffffff" strokeOpacity=".05" /></pattern>
    </defs>
    <rect width="320" height="200" fill={`url(#${id}-bg)`} />
    <rect width="320" height="200" fill={`url(#${id}-grid)`} />
    {children}
  </svg>;
}

function Browser({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx="10" fill={C.panel} stroke={C.line} />
    <path d={`M0 10a10 10 0 0 1 10-10h${w - 20}a10 10 0 0 1 10 10v8H0Z`} fill="#18223a" />
    <circle cx="11" cy="9" r="2.6" fill="#ff6b5f" /><circle cx="19" cy="9" r="2.6" fill="#ffc23d" /><circle cx="27" cy="9" r="2.6" fill="#2fcd5a" />
    <rect x="38" y="5.5" width={Math.max(w - 76, 20)} height="7" rx="3.5" fill="#0c1424" />
    {children}
  </g>;
}

export function LandingArt() {
  return <Frame id="art-lp">
    <Browser x={34} y={26} w={206} h={150}>
      <rect x="14" y="32" width="58" height="6" rx="3" fill={C.cyan} opacity=".8" />
      <rect x="14" y="46" width="118" height="10" rx="5" fill={C.silver} />
      <rect x="14" y="61" width="92" height="10" rx="5" fill={C.silver} opacity=".7" />
      <rect x="14" y="80" width="130" height="5" rx="2.5" fill={C.gray} opacity=".5" />
      <rect x="14" y="90" width="110" height="5" rx="2.5" fill={C.gray} opacity=".5" />
      <rect x="14" y="106" width="70" height="18" rx="9" fill="url(#art-lp-btn)" />
      <rect x="90" y="106" width="52" height="18" rx="9" fill="none" stroke={C.gray} strokeOpacity=".5" />
      <rect x="152" y="32" width="42" height="92" rx="8" fill="#0c1424" stroke={C.line} />
      <circle cx="173" cy="62" r="13" fill={C.blue} opacity=".35" />
      <rect x="160" y="84" width="26" height="4" rx="2" fill={C.gray} opacity=".6" />
      <rect x="160" y="93" width="20" height="4" rx="2" fill={C.gray} opacity=".4" />
    </Browser>
    <g transform="translate(222 70)">
      <rect width="66" height="118" rx="14" fill="#0c1424" stroke="#33415f" strokeWidth="2" />
      <rect x="24" y="6" width="18" height="4" rx="2" fill="#33415f" />
      <rect x="9" y="20" width="36" height="5" rx="2.5" fill={C.cyan} opacity=".8" />
      <rect x="9" y="31" width="48" height="7" rx="3.5" fill={C.silver} />
      <rect x="9" y="42" width="40" height="7" rx="3.5" fill={C.silver} opacity=".7" />
      <rect x="9" y="56" width="48" height="4" rx="2" fill={C.gray} opacity=".5" />
      <rect x="9" y="64" width="40" height="4" rx="2" fill={C.gray} opacity=".5" />
      <rect x="9" y="80" width="48" height="14" rx="7" fill="url(#art-lp-btn)" />
      <circle cx="49" cy="104" r="7" fill="#25d366" />
    </g>
  </Frame>;
}

export function SiteArt() {
  return <Frame id="art-site">
    <Browser x={90} y={18} w={196} h={128} />
    <Browser x={60} y={36} w={196} h={128} />
    <Browser x={30} y={54} w={210} h={132}>
      <rect x="12" y="28" width="26" height="8" rx="4" fill={C.cyan} opacity=".8" />
      {[0, 1, 2, 3].map(i => <rect key={i} x={98 + i * 26} y="30" width="20" height="4" rx="2" fill={C.gray} opacity=".6" />)}
      <rect x="12" y="46" width="186" height="34" rx="6" fill="#0c1424" />
      <rect x="22" y="55" width="96" height="7" rx="3.5" fill={C.silver} />
      <rect x="22" y="67" width="64" height="5" rx="2.5" fill={C.gray} opacity=".5" />
      {[0, 1, 2].map(i => <g key={i} transform={`translate(${12 + i * 64} 88)`}>
        <rect width="58" height="34" rx="6" fill="#0c1424" stroke={C.line} />
        <circle cx="12" cy="11" r="5" fill={i === 1 ? C.cyan : C.blue} opacity=".7" />
        <rect x="8" y="21" width="40" height="4" rx="2" fill={C.gray} opacity=".55" />
      </g>)}
    </Browser>
  </Frame>;
}

export function StoreArt() {
  return <Frame id="art-store">
    <Browser x={26} y={22} w={268} h={162}>
      <rect x="12" y="27" width="130" height="12" rx="6" fill="#0c1424" stroke={C.line} />
      <circle cx="22" cy="33" r="3" fill="none" stroke={C.gray} strokeWidth="1.4" />
      <g transform="translate(232 25)">
        <path d="M2 3h4l3 11h13l3-8H8" fill="none" stroke={C.silver} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="18" r="1.8" fill={C.silver} /><circle cx="20" cy="18" r="1.8" fill={C.silver} />
        <circle cx="25" cy="1" r="5" fill={C.blue} /><text x="25" y="3.4" fontSize="7" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="sans-serif">2</text>
      </g>
      {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${12 + i * 62} 50)`}>
        <rect width="56" height="100" rx="8" fill="#0c1424" stroke={C.line} />
        <rect x="6" y="6" width="44" height="40" rx="6" fill={i % 2 ? "#13234a" : "#0f1d3d"} />
        <rect x="16" y="16" width="24" height="20" rx="4" fill={i % 2 ? C.cyan : C.blue} opacity=".55" />
        <rect x="6" y="54" width="40" height="4" rx="2" fill={C.silver} opacity=".8" />
        <rect x="6" y="62" width="30" height="4" rx="2" fill={C.gray} opacity=".5" />
        <rect x="6" y="73" width="26" height="6" rx="3" fill={C.cyan} />
        <rect x="6" y="85" width="44" height="10" rx="5" fill="url(#art-store-btn)" />
      </g>)}
    </Browser>
  </Frame>;
}

export function SystemArt() {
  const bars = [34, 52, 40, 66, 58, 78, 70];
  return <Frame id="art-sys">
    <Browser x={22} y={20} w={276} h={164}>
      <rect x="0" y="18" width="52" height="146" fill="#0c1424" />
      <rect x="10" y="30" width="30" height="6" rx="3" fill={C.cyan} opacity=".8" />
      {[0, 1, 2, 3, 4].map(i => <rect key={i} x="10" y={48 + i * 14} width={i === 1 ? 34 : 26} height="5" rx="2.5" fill={i === 1 ? C.silver : C.gray} opacity={i === 1 ? 1 : .45} />)}
      {[0, 1, 2].map(i => <g key={i} transform={`translate(${62 + i * 70} 28)`}>
        <rect width="62" height="34" rx="7" fill="#0c1424" stroke={C.line} />
        <rect x="8" y="8" width="24" height="4" rx="2" fill={C.gray} opacity=".6" />
        <rect x="8" y="17" width={[34, 28, 38][i]} height="9" rx="4.5" fill={i === 0 ? C.cyan : C.silver} />
      </g>)}
      <g transform="translate(62 70)">
        <rect width="132" height="84" rx="8" fill="#0c1424" stroke={C.line} />
        {bars.map((h, i) => <rect key={i} x={12 + i * 17} y={74 - h * .78} width="10" height={h * .78} rx="3" fill={i === 5 ? C.cyan : C.blue} opacity={i === 5 ? 1 : .7} />)}
      </g>
      <g transform="translate(202 70)">
        <rect width="62" height="84" rx="8" fill="#0c1424" stroke={C.line} />
        <circle cx="31" cy="36" r="18" fill="none" stroke={C.line} strokeWidth="7" />
        <circle cx="31" cy="36" r="18" fill="none" stroke={C.cyan} strokeWidth="7" strokeDasharray="80 113" strokeLinecap="round" transform="rotate(-90 31 36)" />
        <rect x="12" y="64" width="38" height="5" rx="2.5" fill={C.gray} opacity=".55" />
      </g>
    </Browser>
  </Frame>;
}
