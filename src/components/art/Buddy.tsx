import type { SVGProps } from "react";
import type { AvatarId } from "@/lib/room";
import type { Seat } from "@/games/types";
import { Avatar } from "./Avatar";

const SWEATERS = [
  { base: "#e58b7f", shade: "#cc6f64", knit: "#f6c5bb" },
  { base: "#7fafd6", shade: "#5f92bd", knit: "#c6deef" },
];

/** A player in their seat colour's sweater, from the waist up. */
export function Buddy({ avatar, seat, ...svg }: { avatar: AvatarId; seat: Seat } & SVGProps<SVGSVGElement>) {
  const { base, shade, knit } = SWEATERS[seat];
  return (
    <svg viewBox="0 0 140 170" overflow="visible" aria-hidden {...svg}>
      <path d="M20 170c-3-46 12-68 50-68s53 22 50 68z" fill={base} />
      <path d="M96 107c18 8 26 28 24 63H98c4-26 4-46-2-63z" fill={shade} />
      <path d="M24 144h94M21 158h98" stroke={knit} strokeWidth="5" strokeDasharray="2 9" strokeLinecap="round" />
      <path d="M48 104q22 16 44 0" fill="none" stroke={knit} strokeWidth="8" strokeLinecap="round" />
      <g className="sway" style={{ animationDelay: seat ? "-2.2s" : "0s" }}>
        <Avatar id={avatar} x={12} y={2} width={116} height={116} />
      </g>
    </svg>
  );
}
