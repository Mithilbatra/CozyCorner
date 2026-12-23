import type { ReactNode, SVGProps } from "react";
import type { Color, PieceSymbol } from "./logic";

const BASE = (
  <>
    <path d="M30 78q20-7 40 0l3 6H27z" />
    <rect x="20" y="82" width="60" height="11" rx="5.5" />
  </>
);

const SHAPES: Record<PieceSymbol, ReactNode> = {
  p: (
    <>
      <path d="M43 50c0 14-9 18-11 29h36c-2-11-11-15-11-29z" />
      <rect x="35" y="46" width="30" height="8" rx="4" />
      <circle cx="50" cy="33" r="14.5" />
    </>
  ),
  r: (
    <>
      <path d="M35 40l-4 39h38l-4-39z" />
      <path d="M27 17q0-3 3-3h7v8h8v-8h10v8h8v-8h7q3 0 3 3v17q0 8-8 8H35q-8 0-8-8z" />
    </>
  ),
  n: (
    <>
      <path d="M31 80c-1-15 14-21 14-34-6 6-11 5-15 9-5 4-12 1-12-6 0-6 5-8 8-14 4-9 9-14 18-17l2-9 9 8c17 4 25 20 24 37-1 11-6 17-6 26z" />
      <path d="M57 20c10 7 13 18 12 33" fill="none" className="detail" />
      <circle cx="42" cy="33" r="3.2" className="dot" /> <circle cx="24" cy="47" r="1.9" className="dot" />
    </>
  ),
  b: (
    <>
      <path d="M43 56c0 11-9 15-11 23h36c-2-8-11-12-11-23z" />
      <rect x="34" y="52" width="32" height="8" rx="4" />
      <path d="M50 15c15 10 20 25 11 38H39c-9-13-4-28 11-38z" />
      <circle cx="50" cy="13" r="5.5" />
      <path d="M57 26l-9 14" fill="none" className="detail" />
    </>
  ),
  q: (
    <>
      <path d="M31 47c4 11 4 22 1 32h36c-3-10-3-21 1-32z" />
      <path d="M17 26l13 27h40l13-27-17 12-5-20-11 17-11-17-5 20z" />
      <circle cx="16" cy="23" r="5" /> <circle cx="38" cy="15" r="5" /> <circle cx="62" cy="15" r="5" /> <circle cx="84" cy="23" r="5" />
      <path d="M33 60q17 6 34 0" fill="none" className="detail" />
    </>
  ),
  k: (
    <>
      <path d="M46 5h8v6h6v8h-6v9h-8v-9h-6v-8h6z" />
      <path d="M50 34c4-10 30-14 32 3 1 11-9 17-14 25H32c-5-8-15-14-14-25 2-17 28-13 32-3z" />
      <path d="M32 60c3 7 2 13 0 19h36c-2-6-3-12 0-19z" />
      <path d="M50 36v18M33 63q17 6 34 0" fill="none" className="detail" />
    </>
  ),
};

export function ChessPiece({ type, color, ...svg }: { type: PieceSymbol; color: Color } & Omit<SVGProps<SVGSVGElement>, "type">) {
  const [fill, stroke, detail] = color === "w" ? ["#fffaf0", "#6b4c3e", "#c9a98c"] : ["#5a4350", "#2f2129", "#b496a6"];
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...svg} style={{ "--detail": detail, ...svg.style } as React.CSSProperties} className={`chess-piece ${svg.className ?? ""}`}>
      <g fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {SHAPES[type]}
        {BASE}
      </g>
    </svg>
  );
}
