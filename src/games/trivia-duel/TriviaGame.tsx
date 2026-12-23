"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { createTrivia, playTrivia, scoreOf } from "./logic";

const HUES = ["bg-pink", "bg-butter", "bg-sage", "bg-blue"];

export default function TriviaGame() {
  const { state, move, underway } = useGame(createTrivia, playTrivia);
  const players = usePlayers();
  const { deck, at, picked, marks, turn, outcome } = state;
  const card = deck[at];
  const each = deck.length / 2;
  const right = picked === card.right;

  return (
    <GameTable state={state} underway={underway} prompt={picked === null ? "pick an answer" : right ? "correct!" : "not this time"}
      notes={marks.map((mine, seat) => (
        <div key={seat}>
          <p className="font-display text-2xl leading-none font-bold tabular-nums">{scoreOf(mine)} <span className="text-base">right</span></p>
          <div aria-hidden className="mt-1.5 flex flex-wrap justify-center gap-1">{Array.from({ length: each }, (_, i) => <span key={i} className={`size-2.5 rounded-full ${mine[i] === undefined ? "bg-line" : mine[i] ? "bg-sage-deep" : "bg-berry"}`} />)}</div>
        </div>
      )) as [React.ReactNode, React.ReactNode]}>
      <div className="w-[min(calc(100vw-3rem),640px)] max-w-full rounded-2xl bg-cream px-4 py-6 text-lid-ink sm:px-8">
        <p className="text-center font-bold"><span className="rounded-full bg-lavender px-3.5 py-1">{card.topic}</span></p>
        <motion.h2 key={at} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="my-5 grid min-h-20 place-items-center text-center text-2xl leading-snug sm:text-3xl">{card.question}</motion.h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {card.options.map((option, i) => {
            const [isRight, isPick] = [i === card.right, i === picked];
            return (
              <button key={`${at}-${i}`} disabled={picked !== null} onClick={() => { if (move({ pick: i })) play(isRight ? "match" : "bust"); }}
                aria-label={picked === null ? option : `${option}${isRight ? ", the right answer" : isPick ? ", your answer" : ""}`}
                className={`flex min-h-16 items-center gap-3 rounded-2xl px-4 py-3 text-left text-lg leading-tight font-bold transition-[transform,opacity] enabled:hover:-translate-y-0.5 enabled:hover:shadow-card ${picked === null ? HUES[i] : isRight ? "bg-sage-deep text-cream" : isPick ? "bg-berry text-cream" : `${HUES[i]} opacity-45`}`}>
                <span className="font-display grid size-9 shrink-0 place-items-center rounded-full bg-cream pt-0.5 text-lid-ink">{picked !== null && isRight ? <Check size={20} strokeWidth={3} aria-hidden /> : isPick ? <X size={20} strokeWidth={3} aria-hidden /> : "ABCD"[i]}</span>
                {option}
              </button>
            );
          })}
        </div>
        <div className="mt-5 flex min-h-24 flex-col items-center justify-center gap-3 text-center">
          <p aria-live="polite" className="font-bold">{picked === null ? `Question ${marks[turn].length + 1} of ${each} for ${players[turn].name}` : right ? "Yes! One more to you." : `It was ${card.options[card.right]}.`}</p>
          {picked !== null && !outcome && <button autoFocus className="key px-7 text-lg" onClick={() => { move("next"); play("tap"); }}>{at + 1 < deck.length ? "Next question" : "See who won"}</button>}
        </div>
      </div>
    </GameTable>
  );
}
