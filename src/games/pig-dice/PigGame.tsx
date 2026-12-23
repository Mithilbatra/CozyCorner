"use client";

import { motion } from "framer-motion";
import { Avatar } from "@/components/art/Avatar";
import { Die, useDice } from "@/components/play/dice";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { createPig, playPig } from "./logic";

export default function PigGame() {
  const { state, move, underway } = useGame(createPig, playPig);
  const players = usePlayers();
  const { dice, throws, rolling, throwDice } = useDice((roll) => {
    const next = move({ roll });
    if (next?.last && "lost" in next.last && next.last.lost) play("bust");
  });
  const { scores, pot, target, last, turn } = state;
  const toWin = scores[turn] + pot >= target;

  const news = rolling ? "Round and round they go…"
    : !last ? `First to bank ${target} points wins.`
    : "held" in last ? `${players[last.seat].name} banked ${last.held}. Sensible.`
    : last.lost === "everything" ? `Two ones! ${players[last.seat].name} loses every single point. Ouch.`
    : last.lost ? `A one! The pig ate ${players[last.seat].name}’s points.`
    : toWin ? "That’s enough to win. Hold it!"
    : "Roll again, or play it safe?";

  return (
    <GameTable state={state} underway={underway} prompt={pot && !rolling ? "roll again or hold" : "roll the dice"}
      notes={scores.map((n, seat) => <p key={seat} className="font-display text-2xl leading-none font-bold tabular-nums">{n} <span className="text-base">of {target}</span></p>) as [React.ReactNode, React.ReactNode]}>
      <div className="flex w-[min(calc(100vw-3rem),560px)] flex-col items-center gap-5 rounded-2xl bg-cream px-4 py-6 text-lid-ink sm:px-8">
        <div className="w-full space-y-3">
          {players.map((p, seat) => {
            const banked = Math.min(100, (scores[seat] / target) * 100);
            const risky = seat === turn ? Math.min(100, ((scores[seat] + pot) / target) * 100) : banked;
            return (
              <div key={p.id} className="relative h-9 rounded-full bg-lid-ink/10" role="img" aria-label={`${p.name}: ${scores[seat]} of ${target} points`}>
                <div className="absolute inset-y-0 right-9 left-0">
                  <motion.span className={`absolute inset-y-0 left-0 rounded-l-full ${seat ? "bg-p2/40" : "bg-p1/40"}`} initial={false} animate={{ width: `calc(${risky}% + 18px)` }} />
                  <motion.span className={`absolute inset-y-0 left-0 rounded-l-full ${seat ? "bg-p2" : "bg-p1"}`} initial={false} animate={{ width: `calc(${banked}% + 18px)` }} />
                  <motion.span className={`absolute -top-1 grid size-11 -translate-x-1 place-items-center rounded-full border-3 bg-cream ${seat ? "border-p2-deep" : "border-p1-deep"}`} initial={false} animate={{ left: `${risky}%` }}>
                    <Avatar id={p.avatar} className="size-8" />
                  </motion.span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative flex w-full items-center justify-center rounded-[2rem] bg-sage px-4 pt-12 pb-8 shadow-[inset_0_5px_0_#6f916055]">
          <div className={`flex gap-6 ${throws ? "" : "opacity-60"}`}>
            {Array.from({ length: state.dice }, (_, i) => <Die key={i} value={dice[i] ?? 6 - i} throws={throws} className="sm:[--die:5.5rem]" />)}
          </div>
          <motion.span key={last && "lost" in last && last.lost ? throws : "calm"} className="absolute right-3 -bottom-2 w-16 sm:right-6 sm:w-24" animate={last && "lost" in last && last.lost && !rolling ? { y: [0, -18, 0, -10, 0], rotate: [0, -8, 6, 0] } : {}} transition={{ duration: 0.7 }}>
            <Avatar id="pig" />
          </motion.span>
        </div>

        <div className="text-center">
          <p className="font-display text-5xl leading-none font-bold tabular-nums" aria-label={`${pot} points in the pot`}>{pot}</p>
          <p className="mt-1 text-sm">in the pot, not safe yet</p>
        </div>
        <p aria-live="polite" className="min-h-12 text-center text-lg leading-tight font-bold">{news}</p>
        {!state.outcome && (
          <div className="flex flex-wrap justify-center gap-3">
            <button className="key min-w-36 px-7 text-xl" disabled={rolling} onClick={() => throwDice(state.dice)}>Roll</button>
            <button className="key key-plain min-w-36 px-7 text-xl" disabled={rolling || !pot} onClick={() => move("hold") && play("match")}>Hold {pot > 0 && pot}</button>
          </div>
        )}
      </div>
    </GameTable>
  );
}
