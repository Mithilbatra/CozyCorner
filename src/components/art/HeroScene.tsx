"use client";

import { usePlayers } from "@/lib/room";
import { Buddy } from "./Buddy";
import { Token } from "./Token";

const Mug = ({ x, fill, shade }: { x: number; fill: string; shade: string }) => (
  <g transform={`translate(${x} 0)`}>
    <g fill="none" stroke="#fffaf0" strokeWidth="4" strokeLinecap="round">
      <path className="steam" d="M12 356q-6-9 0-17t0-16" />
      <path className="steam" style={{ animationDelay: "-1.5s" }} d="M25 356q-6-9 0-17t0-16" />
    </g>
    <path d="M36 373h7a8 8 0 0 1 0 17h-8" fill="none" stroke={shade} strokeWidth="6" />
    <path d="M0 362h38v28a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill={fill} />
    <path d="M28 362h10v28a12 12 0 0 1-12 12c4-8 4-26 2-40z" fill={shade} />
    <ellipse cx="19" cy="363" rx="19" ry="4" fill="#7a4d36" />
  </g>
);

const NameCard = ({ x, name }: { x: number; name: string }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-52 402l6-34h92l6 34z" fill="#e8dac1" />
    <path d="M-52 402l4-32h96l4 32z" fill="#fffcf5" />
    <text y="393" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="18" fill="#46332c">
      {name.length > 10 ? `${name.slice(0, 9)}…` : name}
    </text>
  </g>
);

/** The two people playing right now, at their usual table by the window. */
export function HeroScene({ className }: { className?: string }) {
  const [one, two] = usePlayers();
  return (
    <svg viewBox="0 0 760 540" className={className} role="img" aria-label={`${one.name} and ${two.name} playing Connect 4 across a café table`} overflow="visible">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="var(--color-sky)" /> <stop offset="1" stopColor="var(--color-sky-low)" />
        </linearGradient>
        <radialGradient id="glow">
          <stop stopColor="var(--color-lamplight)" stopOpacity=".85" /> <stop offset="1" stopColor="var(--color-lamplight)" stopOpacity="0" />
        </radialGradient>
        <clipPath id="pane"><rect x="64" y="34" width="250" height="206" rx="16" /></clipPath>
      </defs>

      {/* Window */}
      <g clipPath="url(#pane)">
        <path d="M64 34h250v206H64z" fill="url(#sky)" />
        <g className="day">
          <circle cx="262" cy="82" r="24" fill="#fbd45f" />
          <g fill="#fff" className="drift">
            <path d="M92 112a18 18 0 0 1 32-10 15 15 0 0 1 26 10 11 11 0 0 1 0 20H98a11 11 0 0 1-6-20z" />
            <path d="M206 142a13 13 0 0 1 23-7 11 11 0 0 1 18 7 8 8 0 0 1 0 15h-36a8 8 0 0 1-5-15z" opacity=".85" />
          </g>
        </g>
        <g className="night" fill="#fff3c4">
          <path d="M268 58a26 26 0 1 0 14 40 22 22 0 0 1-14-40z" />
          <path className="twinkle" d="M110 74l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
          <path className="twinkle" style={{ animationDelay: "-1s" }} d="M184 60l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
          <path className="twinkle" style={{ animationDelay: "-2s" }} d="M206 128l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
        </g>
        <path d="M64 206q42-46 92-18 44-40 92-12 40-20 66 6v60H64z" fill="var(--color-wainscot)" />
        <path d="M64 226q60-30 120-10 70-26 130 2v24H64z" fill="var(--color-wainscot-line)" />
      </g>
      <g fill="none" stroke="var(--color-cream)" strokeWidth="11">
        <rect x="64" y="34" width="250" height="206" rx="16" /> <path d="M189 34v206M64 128h250" strokeWidth="8" />
      </g>
      <path d="M44 240h290v15a5 5 0 0 1-5 5H49a5 5 0 0 1-5-5z" fill="var(--color-cream)" />
      <path d="M48 22h52c4 74-14 120-52 140z" fill="var(--color-pink)" />
      <path d="M330 22h-52c-4 74 14 120 52 140z" fill="var(--color-pink)" />
      <path d="M62 22c4 60-2 100-14 128M314 22c-4 60 2 100 14 128M82 22c2 54-6 86-18 114M296 22c-2 54 6 86 18 114" fill="none" stroke="var(--color-pink-deep)" strokeWidth="3" opacity=".45" />
      <path d="M30 18h318" stroke="var(--color-wood-deep)" strokeWidth="9" strokeLinecap="round" />

      {/* Shelf of favourites */}
      <g>
        <rect x="518" y="92" width="46" height="60" rx="5" fill="var(--color-lavender)" /> <path d="M518 106h46" stroke="var(--color-lavender-deep)" strokeWidth="5" />
        <rect x="568" y="78" width="26" height="74" rx="5" fill="var(--color-berry)" /> <path d="M575 90h12M575 140h12" stroke="var(--color-pink)" strokeWidth="4" />
        <rect x="598" y="98" width="34" height="54" rx="5" fill="var(--color-butter)" /> <circle cx="615" cy="125" r="8" fill="var(--color-butter-deep)" />
        <g className="sway">
          <path d="M678 122c-2-26-20-34-30-32 2 18 14 30 30 32zM678 122c0-30 12-46 28-48 2 22-10 42-28 48zM678 124c10-16 26-20 36-16-4 14-20 20-36 16z" fill="#7da06c" />
          <path d="M678 122V100" stroke="#5d7f4f" strokeWidth="3" />
        </g>
        <path d="M658 122h40l-5 30h-30z" fill="#d9825f" /> <path d="M654 118h48v9h-48z" fill="#e6977a" />
        <rect x="500" y="152" width="228" height="13" rx="4" fill="var(--color-wood)" />
        <path d="M530 165v17M698 165v17" stroke="var(--color-wood-deep)" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Lamp */}
      <circle cx="418" cy="126" r="210" fill="url(#glow)" />
      <path d="M418-400V62" stroke="var(--color-ink)" strokeWidth="4" className="hidden lg:inline" />
      <path d="M418 0V62M404 0h28" stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" className="lg:hidden" />
      <circle cx="418" cy="122" r="15" fill="var(--color-lamplight)" />
      <path d="M362 118c4-36 26-58 56-58s52 22 56 58c0 6-112 6-112 0z" fill="var(--color-lavender-deep)" />
      <path d="M440 64c18 10 30 28 34 54 0 3-14 4-30 5 6-22 4-42-4-59z" fill="#75639f" />

      {/* Chairs, players */}
      <path d="M96 284h148a16 16 0 0 1 16 16v140H80V300a16 16 0 0 1 16-16zM516 284h148a16 16 0 0 1 16 16v140H500V300a16 16 0 0 1 16-16z" fill="var(--color-wood-deep)" />
      <Buddy avatar={one.avatar} seat={0} x={66} y={174} width={208} height={252} />
      <Buddy avatar={two.avatar} seat={1} x={486} y={174} width={208} height={252} />

      {/* Table and everything on it */}
      <path d="M126 420h30l-16 118h-22zM604 420h30l8 118h-22z" fill="var(--color-wood-deep)" />
      <path d="M22 414h716v12a12 12 0 0 1-12 12H34a12 12 0 0 1-12-12z" fill="var(--color-wood-deep)" />
      <rect x="14" y="400" width="732" height="22" rx="11" fill="var(--color-wood-light)" />
      <path d="M210 366c28-6 52 4 64 30" fill="none" stroke="#e58b7f" strokeWidth="27" strokeLinecap="round" />
      <circle cx="277" cy="394" r="12" fill="#fff3e0" />
      <path d="M550 366c-28-6-52 4-64 30" fill="none" stroke="#7fafd6" strokeWidth="27" strokeLinecap="round" />
      <circle cx="483" cy="394" r="12" fill="#fff3e0" />
      <NameCard x={128} name={one.name} />
      <NameCard x={632} name={two.name} />
      <Mug x={26} fill="#b9cfa9" shade="#93b181" />
      <Mug x={692} fill="#d1c5ea" shade="#ae9ed2" />

      <g>
        <rect x="293" y="278" width="175" height="118" fill="#dcae52" />
        <path d="M306 396l-10 10M454 396l10 10" stroke="#a87a2a" strokeWidth="9" strokeLinecap="round" />
        <g className="disc-drop"><Token seat={0} x={352} y={284} width={24} height={24} /></g>
        <path fillRule="evenodd" fill="#f4cf74" d={`M298 272h164a8 8 0 0 1 8 8v114a8 8 0 0 1-8 8H298a8 8 0 0 1-8-8V280a8 8 0 0 1 8-8z${Array.from({ length: 24 }, (_, i) => `M${304.5 + (i % 6) * 28} ${296 + Math.floor(i / 6) * 28}a11.5 11.5 0 1 0 23 0a11.5 11.5 0 1 0-23 0z`).join("")}`} />
        {[[1, 2, 0], [2, 2, 1], [0, 3, 1], [1, 3, 0], [2, 3, 1], [3, 3, 0], [4, 3, 1], [3, 2, 0], [2, 1, 0]].map(([c, r, seat]) => (
          <Token key={`${c}${r}`} seat={seat as 0 | 1} x={304 + c * 28} y={284 + r * 28} width={24} height={24} />
        ))}
      </g>
    </svg>
  );
}
