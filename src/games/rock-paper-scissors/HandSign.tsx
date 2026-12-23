import type { SVGProps } from "react";
import type { Seat } from "../types";
import type { Hand } from "./logic";

const WOOL = [{ base: "#e58b7f", edge: "#b9574f" }, { base: "#7fafd6", edge: "#3f7099" }];

/** Fingers as [knuckle, tip] strokes, drawn once thick for the outline and again for the wool. */
const FINGERS: Record<Hand, string> = {
  rock: "",
  paper: "M33 54L25 20M45 50L43 9M57 50L60 9M68 54L78 21",
  scissors: "M43 52L30 11M57 52L72 12",
};

/** A knitted glove in the player's colour. */
export function HandSign({ hand, seat, ...svg }: { hand: Hand; seat: Seat } & SVGProps<SVGSVGElement>) {
  const { base, edge } = WOOL[seat];
  const fingers = { d: FINGERS[hand], fill: "none", strokeLinecap: "round" } as const;
  const open = hand === "paper";
  return (
    <svg viewBox="0 0 100 110" aria-hidden {...svg}>
      <path {...fingers} stroke={edge} strokeWidth="18" />
      {open && <path d="M31 72L11 50" stroke={edge} strokeWidth="18" strokeLinecap="round" />}
      <rect x="22" y={open ? 44 : 36} width="56" height={open ? 48 : 56} rx="19" fill={edge} />
      <path d="M30 84h40v20H30z" fill={edge} />
      <path {...fingers} stroke={base} strokeWidth="12" />
      {open && <path d="M33 74L11 50" stroke={base} strokeWidth="12" strokeLinecap="round" />}
      <rect x="25" y={open ? 47 : 39} width="50" height={open ? 42 : 50} rx="16" fill={base} />
      {hand === "rock" && <path d="M38 42v17M50 42v17M62 42v17" stroke={edge} strokeWidth="3.5" strokeLinecap="round" opacity=".7" />}
      {hand === "scissors" && <path d="M50 62v10M63 62v10" stroke={edge} strokeWidth="3.5" strokeLinecap="round" opacity=".7" />}
      {!open && <><path d="M28 72q14 9 32-3" fill="none" stroke={edge} strokeWidth="17" strokeLinecap="round" /><path d="M28 72q14 9 32-3" fill="none" stroke={base} strokeWidth="11" strokeLinecap="round" /></>}
      <rect x="25" y="88" width="50" height="19" rx="7" fill="#fffaf0" stroke={edge} strokeWidth="3" />
      <path d="M35 91v13M45 91v13M55 91v13M65 91v13" stroke={edge} strokeWidth="2.5" opacity=".45" />
    </svg>
  );
}
