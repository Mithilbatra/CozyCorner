"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Avatar } from "@/components/art/Avatar";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { AVATARS } from "@/lib/room";
import { play } from "@/lib/sound";
import { createMemory, flipCard, pairsWon } from "./logic";

const LOOK_TIME = 1200;
const HUES = ["bg-sage", "bg-butter", "bg-pink", "bg-lavender", "bg-blue"];

export default function MemoryGame() {
  const { state, move, underway } = useGame(createMemory, flipCard);
  const score = pairsWon(state);
  const looking = state.up.length === 2;

  useEffect(() => {
    if (!looking) return;
    const timer = setTimeout(() => move("settle"), LOOK_TIME);
    return () => clearTimeout(timer);
  }); // `move` closes over this turn's state, so re-arm with whichever render is current.

  const flip = (card: number) => {
    const next = move(card);
    if (next) play(next.owners[card] !== null ? "match" : "flip");
  };

  return (
    <GameTable state={state} underway={underway} prompt={looking ? "remember those!" : state.up.length ? "now find its twin" : "turn over a card"}
      notes={[<Pairs key={0} n={score[0]} />, <Pairs key={1} n={score[1]} />]}>
      <div className="grid w-[min(calc(100vw-3rem),calc(var(--room)*var(--cols)/4.9),760px)] max-w-full grid-cols-4 gap-2 max-sm:w-[calc(100vw-3rem)] sm:grid-cols-[repeat(var(--cols),minmax(0,1fr))] sm:gap-3" style={{ "--cols": state.cards.length / 4 } as React.CSSProperties}>
        {state.cards.map((face, card) => {
          const owner = state.owners[card];
          const shown = owner !== null || state.up.includes(card);
          return (
            <button key={card} onClick={() => flip(card)} disabled={shown || looking || !!state.outcome}
              aria-label={`Card ${card + 1}, ${shown ? AVATARS[face] : "face down"}${owner !== null ? `, won by player ${owner + 1}` : ""}`}
              className="relative aspect-[4/5] rounded-xl transition-transform [perspective:700px] enabled:hover:-translate-y-1">
              <motion.span className="absolute inset-0 block [transform-style:preserve-3d]" initial={false} animate={{ rotateY: shown ? 180 : 0 }} transition={{ duration: 0.42, ease: "easeInOut" }}>
                <span className="absolute inset-0 grid place-items-center rounded-xl border-[5px] border-cream bg-lavender-deep bg-[radial-gradient(circle,#ffffff38_2px,transparent_2.5px)] bg-[size:14px_14px] shadow-md [backface-visibility:hidden]">
                  <svg viewBox="0 0 100 100" className="w-1/2" aria-hidden>
                    <rect x="14" y="14" width="72" height="72" rx="20" fill="#fffaf0" transform="rotate(-8 50 50)" />
                    <g fill="#8d7ab8"><circle cx="35" cy="37" r="7" /> <circle cx="66" cy="33" r="7" /> <circle cx="50" cy="50" r="7" /> <circle cx="35" cy="68" r="7" /> <circle cx="67" cy="63" r="7" /></g>
                  </svg>
                </span>
                {/* The face only exists once it's turned over, so nobody can find it in the page source. */}
                <span className={`absolute inset-0 grid place-items-center rounded-xl border-[5px] shadow-md [transform:rotateY(180deg)] [backface-visibility:hidden] ${HUES[face % HUES.length]} ${owner === null ? "border-cream" : owner ? "border-p2-deep" : "border-p1-deep"}`}>
                  {shown && <Avatar id={AVATARS[face]} className="w-[78%]" />}
                </span>
              </motion.span>
            </button>
          );
        })}
      </div>
    </GameTable>
  );
}

const Pairs = ({ n }: { n: number }) => <p className="font-display text-2xl leading-none font-bold tabular-nums">{n} <span className="text-base">{n === 1 ? "pair" : "pairs"}</span></p>;
