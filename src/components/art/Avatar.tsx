import type { ReactNode, SVGProps } from "react";
import type { AvatarId } from "@/lib/room";

const INK = "#43302b";

const Eyes = ({ y = 53, gap = 15, r = 4.2 }) => (
  <g className="blink" fill={INK}>
    <circle cx={50 - gap} cy={y} r={r} />
    <circle cx={50 + gap} cy={y} r={r} />
    <circle cx={51.4 - gap} cy={y - 1.5} r={r / 3} fill="#fff" />
    <circle cx={51.4 + gap} cy={y - 1.5} r={r / 3} fill="#fff" />
  </g>
);
const Blush = ({ y = 62, gap = 24, fill = "#f0938b" }) => (
  <g fill={fill} opacity=".55">
    <ellipse cx={50 - gap} cy={y} rx="6" ry="4" />
    <ellipse cx={50 + gap} cy={y} rx="6" ry="4" />
  </g>
);
const Smile = ({ y = 66, w = 5 }) => (
  <path
    d={`M${50 - w} ${y}q${w / 2} ${w * 0.8} ${w} 0q${w / 2} ${w * 0.8} ${w} 0`}
    fill="none"
    stroke={INK}
    strokeWidth="2.4"
    strokeLinecap="round"
  />
);
const Nose = ({ y = 61, rx = 4.5, ry = 3.4, fill = INK }) => <ellipse cx="50" cy={y} rx={rx} ry={ry} fill={fill} />;
/** Mirrors its children across the face's centre line. */
const Pair = ({ children }: { children: ReactNode }) => (
  <>
    {children}
    <g transform="matrix(-1 0 0 1 100 0)">{children}</g>
  </>
);

const FACES: Record<AvatarId, ReactNode> = {
  bear: (
    <>
      <Pair>
        <circle cx="24" cy="29" r="13" fill="#b07d56" />
        <circle cx="24" cy="29" r="7" fill="#e7b898" />
      </Pair>
      <ellipse cx="50" cy="56" rx="36" ry="33" fill="#c08d63" />
      <ellipse cx="50" cy="66" rx="16" ry="12" fill="#f3dcc0" />
      <Eyes y={52} /> <Blush /> <Nose /> <Smile y={67} />
    </>
  ),
  frog: (
    <>
      <Pair>
        <circle cx="29" cy="31" r="14" fill="#8fb878" />
        <circle cx="29" cy="31" r="9" fill="#fffaf0" />
      </Pair>
      <ellipse cx="50" cy="60" rx="38" ry="29" fill="#9cc585" />
      <ellipse cx="50" cy="75" rx="24" ry="12" fill="#c5dfaf" />
      <g className="blink" fill={INK}>
        <circle cx="30.5" cy="32" r="5" /> <circle cx="69.5" cy="32" r="5" />
        <circle cx="32" cy="30" r="1.7" fill="#fff" /> <circle cx="71" cy="30" r="1.7" fill="#fff" />
      </g>
      <Blush y={58} gap={26} />
      <path d="M34 60q16 13 32 0" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  cat: (
    <>
      <Pair>
        <path d="M17 46C14 30 15 18 19 15c4-2 15 6 21 14z" fill="#e9a663" />
        <path d="M22 36c-1-8 0-13 1-14 2 0 7 4 10 8z" fill="#f6c9b4" />
      </Pair>
      <ellipse cx="50" cy="57" rx="36" ry="31" fill="#f0b271" />
      <path d="M50 27v12M41 29l2 9M59 29l-2 9" stroke="#d08a45" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="50" cy="67" rx="14" ry="10" fill="#fdebd3" />
      <Eyes y={54} /> <Blush y={64} /> <Nose y={62.5} rx={3.4} ry={2.6} fill="#c9615c" /> <Smile y={67} />
      <Pair>
        <path d="M16 60l-10-2M16 66l-10 2" stroke="#b77b40" strokeWidth="1.8" strokeLinecap="round" />
      </Pair>
    </>
  ),
  bunny: (
    <>
      <Pair>
        <path d="M27 40C16 20 19 1 28 1s17 18 15 34z" fill="#fbf1ea" />
        <path d="M30 34c-6-14-5-26-1-26s8 13 8 25z" fill="#f2bcb8" />
      </Pair>
      <ellipse cx="50" cy="62" rx="34" ry="30" fill="#fffaf4" />
      <Eyes y={58} /> <Blush y={68} /> <Nose y={66} rx={3.6} ry={2.6} fill="#db7f7c" /> <Smile y={70} />
      <path d="M46.5 75h7v5.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2z" fill="#fff" stroke="#e4d3c8" strokeWidth="1.2" />
    </>
  ),
  fox: (
    <>
      <Pair>
        <path d="M15 46C10 28 11 14 16 12c5-1 18 9 24 19z" fill="#d9713f" />
        <path d="M20 35c-2-8-1-14 0-15 3 0 8 5 12 10z" fill="#4e362f" />
      </Pair>
      <path d="M50 27c22 0 38 13 38 28S68 88 50 88 12 70 12 55s16-28 38-28z" fill="#e88450" />
      <path d="M50 88C33 88 13 72 12 56c14-2 30 4 38 14 8-10 24-16 38-14-1 16-21 32-38 32z" fill="#fff3e2" />
      <Eyes y={53} gap={17} /> <Blush y={65} gap={25} /> <Nose y={70} rx={5} ry={3.8} /> <Smile y={76} />
    </>
  ),
  panda: (
    <>
      <Pair>
        <circle cx="22" cy="28" r="13" fill="#4b3f42" />
      </Pair>
      <ellipse cx="50" cy="56" rx="37" ry="33" fill="#fffaf2" />
      <Pair>
        <ellipse cx="34" cy="53" rx="10" ry="12" fill="#4b3f42" transform="rotate(24 34 53)" />
      </Pair>
      <g className="blink" fill="#fff">
        <circle cx="35.5" cy="53" r="4" /> <circle cx="64.5" cy="53" r="4" />
        <circle cx="36" cy="53.5" r="2.2" fill={INK} /> <circle cx="64" cy="53.5" r="2.2" fill={INK} />
      </g>
      <Blush y={69} gap={23} /> <Nose y={64} /> <Smile y={69} />
    </>
  ),
  chick: (
    <>
      <path d="M50 26c-7-4-9-12-4-17 2 4 4 5 5 9 1-5 5-8 9-8 0 7-3 13-10 16z" fill="#eeb63f" />
      <ellipse cx="50" cy="57" rx="35" ry="34" fill="#f9d666" />
      <Pair>
        <path d="M16 58c-9 0-11 8-9 13 7 1 12-3 13-7z" fill="#eebd45" />
      </Pair>
      <Eyes y={52} gap={16} /> <Blush y={62} gap={25} />
      <path d="M41 60q9-6 18 0-3 9-9 9t-9-9z" fill="#ee9040" /> <path d="M41 60q9 4 18 0" fill="none" stroke="#c96f26" strokeWidth="1.8" />
    </>
  ),
  pig: (
    <>
      <Pair>
        <path d="M18 42C10 30 13 18 19 17c7-1 16 6 20 13z" fill="#e79a9b" />
      </Pair>
      <ellipse cx="50" cy="57" rx="37" ry="32" fill="#f5b9b7" />
      <ellipse cx="50" cy="64" rx="14" ry="10.5" fill="#e99a9b" />
      <ellipse cx="45" cy="64" rx="2.6" ry="3.8" fill="#a8545a" /> <ellipse cx="55" cy="64" rx="2.6" ry="3.8" fill="#a8545a" />
      <Eyes y={50} gap={18} /> <Blush y={62} gap={27} fill="#e2696b" />
      <path d="M44 79q6 4.5 12 0" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  koala: (
    <>
      <Pair>
        <circle cx="18" cy="38" r="17" fill="#98a3b3" />
        <circle cx="18" cy="39" r="10" fill="#f0cfd0" />
      </Pair>
      <ellipse cx="50" cy="56" rx="34" ry="32" fill="#aeb9c7" />
      <Eyes y={52} gap={17} /> <Blush y={65} gap={22} />
      <ellipse cx="50" cy="60" rx="7" ry="10" fill="#4c4550" /> <ellipse cx="48" cy="55" rx="2" ry="3" fill="#8a8390" /> <Smile y={74} />
    </>
  ),
  penguin: (
    <>
      <ellipse cx="50" cy="55" rx="37" ry="35" fill="#56657f" />
      <path d="M50 44c5-11 27-10 27 11 0 18-14 29-27 29S23 73 23 55c0-21 22-22 27-11z" fill="#fffaf2" />
      <Eyes y={55} gap={13} /> <Blush y={65} gap={19} />
      <path d="M43 62q7-5 14 0-2 8-7 8t-7-8z" fill="#f0a045" />
      <path d="M46 20q0-9 6-11-1 5 1 8 3-3 6-2-3 3-4 6z" fill="#56657f" />
    </>
  ),
  owl: (
    <>
      <Pair>
        <path d="M17 44C10 28 12 14 15 14c8 2 20 8 25 16z" fill="#8f7bb0" />
      </Pair>
      <ellipse cx="50" cy="56" rx="37" ry="34" fill="#a694c6" />
      <path d="M50 78c-10 0-20-4-26-10 4 14 14 22 26 22s22-8 26-22c-6 6-16 10-26 10z" fill="#e3d8ee" />
      <Pair>
        <circle cx="34" cy="52" r="16" fill="#f6efe0" />
      </Pair>
      <g className="blink" fill={INK}>
        <circle cx="36" cy="52" r="7.5" /> <circle cx="64" cy="52" r="7.5" />
        <circle cx="38.5" cy="49.5" r="2.4" fill="#fff" /> <circle cx="66.5" cy="49.5" r="2.4" fill="#fff" />
      </g>
      <path d="M45 60q5-4 10 0l-5 9z" fill="#eea64a" /> <Blush y={71} gap={24} />
    </>
  ),
  dog: (
    <>
      <ellipse cx="50" cy="55" rx="34" ry="34" fill="#f6e3c5" />
      <path d="M50 21c16 0 30 10 33 26-12 6-24 0-29-9-2-5-4-11-4-17z" fill="#c98f5c" />
      <Pair>
        <path d="M28 26C14 22 5 34 6 52c1 12 9 17 14 11 5-7 4-22 12-31z" fill="#a86f43" />
      </Pair>
      <ellipse cx="50" cy="67" rx="15" ry="11" fill="#fff7e9" />
      <Eyes y={52} /> <Blush y={63} gap={23} /> <Nose y={62} rx={5.5} ry={4} />
      <Smile y={68} /> <path d="M46.5 72.5h7v4a3.5 3.5 0 0 1-7 0z" fill="#e8837f" />
    </>
  ),
};

/** Nest inside another SVG by passing x, y, width and height. */
export function Avatar({ id, label, ...svg }: { id: AvatarId; label?: string } & Omit<SVGProps<SVGSVGElement>, "id">) {
  return (
    <svg viewBox="0 0 100 100" role={label ? "img" : undefined} aria-label={label} aria-hidden={!label} overflow="visible" {...svg}>
      {FACES[id]}
    </svg>
  );
}
