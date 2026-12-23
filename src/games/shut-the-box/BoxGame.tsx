"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Die, useDice } from "@/components/play/dice";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { other } from "../types";
import { createBox, mayUseOneDie, playBox, TILES } from "./logic";

const sum = (numbers: number[]) => numbers.reduce((a, b) => a + b, 0);
const HUES = ["bg-pink", "bg-butter", "bg-sage", "bg-blue", "bg-lavender"];

export default function BoxGame() {
  const { state, move, underway } = useGame(createBox, playBox);
  const players = usePlayers();
  const [picked, setPicked] = useState<number[]>([]);
  const { dice, throws, rolling, throwDice } = useDice((roll) => { if (move({ roll })?.done) play("bust"); });
  const { open, roll, done, scores, turn, rounds } = state;
  const total = roll ? sum(roll) : 0;
  const choosing = roll !== null && !done;
  const thrown = dice.length ? dice : [6, 6];

  const toggle = (n: number) => {
    setPicked(picked.includes(n) ? picked.filter((p) => p !== n) : [...picked, n].sort());
    play("tap");
  };
  const shut = () => {
    const next = move({ shut: picked });
    if (next) play(next.open.length ? "drop" : "match");
    setPicked([]);
  };

  const left = sum(open);
  const news = rolling ? "Rattle, rattle…"
    : done && !open.length ? `${players[turn].name} shut the box! Zero points.`
    : done ? `Nothing makes ${total}. ${left} ${left === 1 ? "point" : "points"} for ${players[turn].name}.`
    : choosing ? (picked.length ? `${picked.join(" + ")} = ${sum(picked)}. You need ${total}.` : `Tap tiles that add up to ${total}.`)
    : open.length === 9 ? "All nine tiles are up. Roll to start." : "Roll again and keep shutting.";

  return (
    <GameTable state={state} underway={underway} prompt={done ? "your turn is over" : choosing ? `make ${total}` : "roll the dice"}
      notes={scores.map((s, seat) => <p key={seat} className="font-display text-2xl leading-none font-bold tabular-nums">{sum(s)} <span className="text-base">{sum(s) === 1 ? "point" : "points"}</span></p>) as [React.ReactNode, React.ReactNode]}>
      <div className="w-[min(calc(100vw-3rem),620px)] rounded-2xl bg-[#8f5f39] p-2.5 shadow-[inset_0_4px_10px_#5f3a1f] sm:p-4">
        <div className="grid grid-cols-9 gap-1 sm:gap-2">
          {TILES.map((n, i) => {
            const up = open.includes(n);
            const on = picked.includes(n);
            return (
              <button key={n} disabled={!choosing || !up} aria-pressed={on} onClick={() => toggle(n)} aria-label={`Tile ${n}${up ? "" : ", shut"}`} className="relative aspect-[5/9] min-w-0 [perspective:600px]">
                <motion.span className="absolute inset-0 block origin-bottom [transform-style:preserve-3d]" initial={false} animate={{ rotateX: up ? 0 : -180, y: on ? "-9%" : up ? "0%" : "-100%", scaleY: up ? 1 : 0.55 }} transition={{ duration: 0.4, ease: "easeInOut" }}>
                  <span className={`font-display absolute inset-0 grid place-items-center rounded-lg pt-1 text-2xl font-bold text-lid-ink shadow-[inset_0_-5px_0_rgb(70_51_44/0.18)] [backface-visibility:hidden] sm:text-5xl ${HUES[i % 5]} ${on ? "outline-4 outline-[#ffd76a]" : ""}`}>{n}</span>
                  <span className="absolute inset-0 rounded-lg bg-[#b98658] shadow-[inset_0_0_0_3px_#a07046] [transform:rotateX(180deg)] [backface-visibility:hidden]" />
                </motion.span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-col items-center gap-4 rounded-xl bg-sage px-3 pt-10 pb-5 text-lid-ink sm:mt-4">
          <div className="flex gap-5">
            {thrown.map((value, i) => <Die key={i} value={value} throws={throws} dim={!roll && !rolling} className="sm:[--die:5rem]" />)}
          </div>
          <p aria-live="polite" className="min-h-7 text-center text-lg font-bold">{news}</p>
          <div className="flex min-h-14 flex-wrap justify-center gap-3">
            {state.outcome ? null
              : done ? <button className="key px-6 text-lg" onClick={() => { move("next"); play("tap"); }}>Pass the dice to {players[other(turn)].name}</button>
              : choosing ? <button className="key px-7 text-lg" disabled={sum(picked) !== total} onClick={shut}>Shut {picked.length ? picked.join(" + ") : "tiles"}</button>
              : <>
                  <button className="key px-7 text-lg" disabled={rolling} onClick={() => throwDice(2)}>Roll {mayUseOneDie(open) ? "two dice" : ""}</button>
                  {mayUseOneDie(open) && <button className="key key-plain px-7 text-lg" disabled={rolling} onClick={() => throwDice(1)}>Roll one die</button>}
                </>}
          </div>
        </div>
        {rounds > 1 && (
          <table className="mt-3 w-full table-fixed rounded-xl bg-cream text-center font-bold text-lid-ink tabular-nums sm:mt-4">
            <thead><tr className="text-sm"><th className="w-[34%] py-1.5 font-bold">Round</th>{Array.from({ length: rounds }, (_, i) => <th key={i}>{i + 1}</th>)}</tr></thead>
            <tbody>
              {players.map((p, seat) => (
                <tr key={p.id} className="border-t-2 border-lid-ink/10">
                  <th className="truncate px-2 py-1.5">{p.name}</th>
                  {Array.from({ length: rounds }, (_, i) => <td key={i}>{scores[seat][i] ?? "–"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </GameTable>
  );
}
