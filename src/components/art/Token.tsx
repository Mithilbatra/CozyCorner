import type { SVGProps } from "react";
import type { Seat } from "@/games/types";

const COLOURS = [
  { base: "#e58b7f", edge: "#b9574f", light: "#f7bdb2" },
  { base: "#7fafd6", edge: "#3f7099", light: "#bfdcf0" },
];
const EMBLEMS = [
  "M50 68C34 57 31 49 34 42c3-7 12-7 16 0 4-7 13-7 16 0 3 7 0 15-16 26z", // heart
  "M50 31l6 12 13 2-9.5 9 2.3 13L50 61l-11.8 6 2.3-13-9.5-9 13-2z", // star
];

/** A playing piece. Heart or star as well as colour, so nobody has to tell them apart by hue. */
export function Token({ seat, king, ...svg }: { seat: Seat; king?: boolean } & SVGProps<SVGSVGElement>) {
  const { base, edge, light } = COLOURS[seat];
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...svg}>
      <circle cx="50" cy="50" r="48" fill={edge} />
      <circle cx="50" cy="47" r="45" fill={base} />
      <path d="M14 44a36 36 0 0 1 72 0" fill="none" stroke={light} strokeWidth="4" strokeLinecap="round" opacity=".8" />
      <circle cx="50" cy="49" r="31" fill="none" stroke={edge} strokeWidth="3" opacity=".45" />
      {king ? (
        <path d="M31 64l-5-29 14 11 10-17 10 17 14-11-5 29z" fill="#ffd76a" stroke="#8a5f17" strokeWidth="3.5" strokeLinejoin="round" />
      ) : (
        <path d={EMBLEMS[seat]} fill={light} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
      )}
    </svg>
  );
}
