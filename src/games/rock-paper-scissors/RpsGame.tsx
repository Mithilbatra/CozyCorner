"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { PassDevice } from "@/components/play/PassDevice";
import { useGame } from "@/components/play/table";
import { pick } from "@/lib/messages";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import type { Seat } from "../types";
import { HandSign } from "./HandSign";
import { createRps, HANDS, tally, throwHand, type Hand, type Round } from "./logic";

/** Three shakes of the fists, then the reveal. */
const SHAKE = 1.35;

const BEATS: Record<Hand, string[]> = {
  rock: ["Rock flattens scissors.", "Rock wins. Subtle as a brick."],
  paper: ["Paper gift-wraps rock.", "Paper wins. Nobody knows how, but it does."],
  scissors: ["Snip, snip. Scissors win.", "Scissors turn paper into confetti."],
};
const TIES = ["Great minds think alike. Go again!", "Snap! That one doesn’t count.", "Same hand. Suspicious. Again!"];

export default function RpsGame() {
  const { state, move, underway } = useGame(createRps, throwHand);
  const players = usePlayers();
  const { rounds, turn, best } = state;
  const score = tally(rounds);
  const [a, b] = state.hands;
  const shaking = a !== null && b !== null;
  const last = rounds.at(-1);

  /** How many rounds both players have finished looking at. */
  const [seen, setSeen] = useState(0);
  /** The choice the person now holding the screen has tapped through to. */
  const [opened, setOpened] = useState("");
  const [line, setLine] = useState("");
  const now = `${rounds.length}-${turn}`;

  useEffect(() => {
    if (!shaking) return;
    const timer = setTimeout(() => {
      const next = move("shoot");
      const { winner, hands } = next!.rounds.at(-1)!;
      setLine(pick(winner === null ? TIES : BEATS[hands[winner]]));
      play(winner === null ? "flip" : "match");
    }, SHAKE * 1000);
    return () => clearTimeout(timer);
  }); // `move` closes over this turn's state, so re-arm with whichever render is current.

  const showing: Round | null = shaking ? { hands: [a, b], winner: null } : last && (state.outcome || seen < rounds.length) ? last : null;

  return (
    <GameTable state={state} underway={underway} prompt={shaking ? "and… shoot!" : showing ? "you choose first next time" : "choose in secret"}
      notes={score.map((n, seat) => <p key={seat} className="font-display text-2xl leading-none font-bold tabular-nums">{n} <span className="text-base">{n === 1 ? "round" : "rounds"}</span></p>) as [React.ReactNode, React.ReactNode]}>
      {showing ? (
        <div className="w-[min(calc(100vw-3rem),620px)] overflow-hidden rounded-2xl bg-cream py-6 text-center text-lid-ink">
          <p className="font-bold">Best of {best}{rounds.length > 0 && `, round ${rounds.length + (shaking ? 1 : 0)}`}</p>
          <div className="flex items-center justify-between" role="img" aria-label={shaking ? "Both fists are shaking" : showing.hands.map((h, i) => `${players[i].name} chose ${h}`).join(", ")}>
            {showing.hands.map((hand, i) => {
              const side = i ? -1 : 1;
              const won = showing.winner === i;
              return (
                <motion.div key={`${i}-${shaking ? "fist" : rounds.length}`} className="w-[44%]" style={{ scaleX: side }}
                  initial={shaking ? false : { x: -20 * side, scale: 0.9 }}
                  animate={shaking ? { y: [0, -36, 0, -36, 0, -36, 0] } : { x: won ? 14 * side : 0, y: 0, scale: showing.winner === null || won ? 1 : 0.86, opacity: showing.winner === null || won ? 1 : 0.55 }}
                  transition={shaking ? { duration: SHAKE, ease: "easeInOut" } : { type: "spring", stiffness: 300, damping: 14 }}>
                  <HandSign hand={shaking ? "rock" : hand} seat={i as Seat} className="w-full rotate-90 py-4" />
                </motion.div>
              );
            })}
          </div>
          <div className="flex min-h-32 flex-col items-center justify-center gap-3 px-4">
            {!shaking && <p aria-live="polite" className="font-display text-2xl font-bold">{line}</p>}
            {!shaking && !state.outcome && <button className="key px-7 text-lg" onClick={() => setSeen(rounds.length)}>Next round</button>}
          </div>
        </div>
      ) : opened !== now ? (
        <PassDevice to={turn} onReady={() => setOpened(now)}>
          {a || b ? "The other hand is chosen. Now yours." : `Round ${rounds.length + 1}. Choose rock, paper or scissors.`}
        </PassDevice>
      ) : (
        <div className="flex w-[min(calc(100vw-3rem),620px)] flex-col items-center gap-5 rounded-2xl bg-cream px-3 py-8 text-lid-ink sm:px-6">
          <h2 className="text-2xl">Your secret weapon</h2>
          <div className="grid w-full grid-cols-3 gap-2 sm:gap-4">
            {HANDS.map((hand) => (
              <button key={hand} onClick={() => { move(hand); play("tap"); }} className="group/hand font-display rounded-2xl bg-lid-ink/6 px-2 pt-4 pb-3 text-lg font-bold capitalize transition-colors hover:bg-butter sm:text-xl">
                <HandSign hand={hand} seat={turn} className="mx-auto mb-2 w-full max-w-32 transition-transform group-hover/hand:-translate-y-1.5 group-hover/hand:-rotate-6" />
                {hand}
              </button>
            ))}
          </div>
          <p className="text-center text-sm">Your choice disappears as soon as you tap.</p>
        </div>
      )}
    </GameTable>
  );
}
