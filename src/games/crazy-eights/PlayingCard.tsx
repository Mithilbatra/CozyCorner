import type { SVGProps } from "react";
import { Avatar } from "@/components/art/Avatar";
import type { AvatarId } from "@/lib/room";
import { isEight, rankOf, suitOf, SUITS } from "./logic";

const RANKS = ["Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King"];
export const nameOf = (card: number) => `${RANKS[rankOf(card) - 1]} of ${SUITS[suitOf(card)]}`;

const SHAPES = [
  "M12 21C5 15.5 2.5 12 2.5 8.2c0-2.9 2.2-4.7 4.7-4.7 2 0 3.8 1.2 4.8 3 1-1.8 2.8-3 4.8-3 2.5 0 4.7 1.8 4.7 4.7C21.5 12 19 15.5 12 21z",
  "M12 2c-3 4.5-9 7.5-9 12a4.6 4.6 0 0 0 7.8 3.3L9.5 22h5l-1.3-4.7A4.6 4.6 0 0 0 21 14c0-4.5-6-7.5-9-12z",
  "M12 2l7.5 10L12 22 4.5 12z",
  "M12 2.2a4.5 4.5 0 0 0-4.2 6.1 4.6 4.6 0 1 0 2.9 7.9L9.5 22h5l-1.2-5.8a4.6 4.6 0 1 0 2.9-7.9A4.5 4.5 0 0 0 12 2.2z",
];
const colour = (suit: number) => (suit % 2 ? "#46332c" : "#b4505a");

export const Suit = ({ suit, ...svg }: { suit: number } & SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden {...svg}><path d={SHAPES[suit]} fill={colour(suit)} /></svg>
);

const COURT: AvatarId[] = ["fox", "cat", "bear"];

/** One card, face up, or its back when there's no card to show. */
export function PlayingCard({ card, ...svg }: { card?: number } & SVGProps<SVGSVGElement>) {
  if (card === undefined) {
    return (
      <svg viewBox="0 0 100 140" aria-hidden {...svg}>
        <rect x="1.5" y="1.5" width="97" height="137" rx="12" fill="#fffaf0" stroke="#d8c3a2" strokeWidth="3" />
        <rect x="9" y="9" width="82" height="122" rx="7" fill="#e58b7f" />
        <path d="M50 22l28 48-28 48-28-48z" fill="#f7bdb2" /> <path d="M50 44l15 26-15 26-15-26z" fill="#b9574f" />
      </svg>
    );
  }
  const [rank, suit] = [rankOf(card), suitOf(card)];
  const corner = (
    <>
      <text x="17" y="32" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="28" letterSpacing={rank === 10 ? -3 : 0} fill={colour(suit)}>{rank === 10 ? "10" : RANKS[rank - 1][0]}</text>
      <Suit suit={suit} x="8" y="37" width="18" height="18" />
    </>
  );
  return (
    <svg viewBox="0 0 100 140" aria-hidden {...svg}>
      <rect x="1.5" y="1.5" width="97" height="137" rx="12" fill={isEight(card) ? "#f7da8c" : "#fffaf0"} stroke="#d8c3a2" strokeWidth="3" />
      {corner} <g transform="rotate(180 50 70)">{corner}</g>
      {rank > 10 ? <Avatar id={COURT[rank - 11]} x={23} y={43} width={54} height={54} /> : <Suit suit={suit} x="28" y="48" width="44" height="44" />}
      {rank === 13 && <path d="M34 46l-3-18 10 8 9-12 9 12 10-8-3 18z" fill="#f4cf74" stroke="#b98427" strokeWidth="2.5" strokeLinejoin="round" />}
      {rank === 12 && <g fill="#f4cf74" stroke="#b98427" strokeWidth="2"><path d="M34 45q16-9 32 0l3-14-11 5-8-10-8 10-11-5z" strokeLinejoin="round" /><circle cx="50" cy="26" r="3" /></g>}
      {rank === 8 && <path d="M50 57l3.5 7.5 8 1-6 5.5 1.6 8L50 75l-7.1 4 1.6-8-6-5.5 8-1z" fill="#f7da8c" />}
    </svg>
  );
}
