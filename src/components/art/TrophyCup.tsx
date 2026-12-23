import type { Trophy } from "@/lib/trophies";

const EMBLEMS: Record<string, string> = {
  first: "M50 30l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z",
  regulars: "M36 36h22v14a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9zM58 39h5a5 5 0 0 1 0 11h-6",
  furniture: "M36 32h28v14H36zM33 44h34v9H33zM37 53v9M63 53v9",
  taster: "M38 38a12 12 0 1 0 24 0M50 50v12M44 62h12",
  shelf: "M34 32h9v24h-9zM45 36h9v20h-9zM56 34h9v22h-9zM32 58h36",
  cupboard: "M33 30h34v32H33zM50 30v32M45 45v3M55 45v3",
  socks: "M42 30h12v16l10 7a6 6 0 0 1-7 10L42 53zM42 37h12",
  words: "M50 36c-5-4-11-5-17-4v26c6-1 12 0 17 4 5-4 11-5 17-4V32c-6-1-12 0-17 4zM50 36v26",
  quiz: "M30 40l20-9 20 9-20 9zM39 45v11c6 5 16 5 22 0V45M70 40v13",
  roll: "M38 34h24v24H38zM44 40h.1M56 52h.1M50 46h.1",
  unstoppable: "M52 28L38 48h11l-3 16 16-22H51z",
  chess: "M50 28v8M46 32h8M40 60h20M42 60c2-8-6-12-4-18 2-5 9-4 12 0 3-4 10-5 12 0 2 6-6 10-4 18",
  admiral: "M34 50h32l-5 11H39zM50 30v19M50 32l13 13H50",
  sleuth: "M56 42a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM53 50l11 11",
  peace: "M50 60C36 50 34 42 37 36c3-5 10-5 13 0 3-5 10-5 13 0 3 6 1 14-13 24z",
  owls: "M55 30a16 16 0 1 0 9 24 14 14 0 0 1-9-24z",
};

export const TrophyCup = ({ trophy, locked, className }: { trophy: Trophy; locked?: boolean; className?: string }) => {
  const fill = locked ? "var(--color-line)" : `var(--color-${trophy.hue})`;
  const edge = locked ? "color-mix(in srgb, var(--color-soft) 45%, var(--color-line))" : `var(--color-${trophy.hue}-deep)`;
  return (
    <svg viewBox="0 0 100 110" className={className} aria-hidden>
      <g fill="none" stroke={edge} strokeWidth="7"><path d="M25 26H12c0 18 6 26 18 28M75 26h13c0 18-6 26-18 28" strokeLinejoin="round" /></g>
      <path d="M44 72h12v18H44z" fill={edge} />
      <path d="M22 16h56v26c0 20-12 34-28 34S22 62 22 42z" fill={fill} stroke={edge} strokeWidth="4" strokeLinejoin="round" />
      <path d="M29 23v20c0 8 2 14 6 19" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity={locked ? 0.15 : 0.6} />
      <rect x="28" y="88" width="44" height="14" rx="4" fill={locked ? edge : "var(--color-wood)"} />
      {!locked && <path d={EMBLEMS[trophy.id]} fill="#fffaf0" stroke="#46332c" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />}
    </svg>
  );
};
