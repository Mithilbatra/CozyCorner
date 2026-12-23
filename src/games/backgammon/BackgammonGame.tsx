"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Token } from "@/components/art/Token";
import { Die, useDice } from "@/components/play/dice";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import type { Seat } from "../types";
import { BAR, CHECKERS, createBackgammon, flip, legalSteps, OFF, pipsLeft, playBackgammon } from "./logic";

/** The board is drawn 300 × 230: six columns, the bar, six columns, then the tray. */
const [WIDE, TALL, COLUMN, SIZE] = [300, 230, 20, 19];
/** Left edge of a point, counted from Player 1's side. Points 1–12 run along the bottom, right to left. */
const leftOf = (point: number) => {
  const column = point <= 12 ? 12 - point : point - 13;
  return 8 + column * COLUMN + (column > 5 ? COLUMN : 0);
};
const BAR_LEFT = 8 + 6 * COLUMN;
const TRAY_LEFT = 8 + 13 * COLUMN + 4;
const across = (x: number) => `${(x / WIDE) * 100}%`;
const down = (y: number) => `${(y / TALL) * 100}%`;

/** Middle of a checker: the `nth` of `many` standing on a player's own point. */
function spot(seat: Seat, point: number, nth: number, many: number): [number, number] {
  if (point === OFF) return [TRAY_LEFT + 10, seat ? 10 + nth * 6 : TALL - 10 - nth * 6];
  if (point === BAR) return [BAR_LEFT + 10, seat ? TALL / 2 + 16 + nth * 9 : TALL / 2 - 16 - nth * 9];
  const mine = seat ? flip(point) : point;
  const offset = 6 + SIZE / 2 + nth * Math.min(SIZE, 88 / many);
  return [leftOf(mine) + COLUMN / 2, mine <= 12 ? TALL - offset : offset];
}

export default function BackgammonGame() {
  const { state, move, undo, underway } = useGame(createBackgammon, playBackgammon);
  const players = usePlayers();
  const { dice: thrown, throws, rolling, throwDice } = useDice((roll) => move({ roll }));
  const [picked, setPicked] = useState<number | null>(null);
  const { men, rolled, dice, turn, hit, outcome } = state;
  const steps = legalSteps(state);
  const sources = new Set(steps.map((s) => s.from));
  // Anyone on the bar has to come in first, so there's nothing to choose.
  const from = sources.has(BAR) ? BAR : picked !== null && sources.has(picked) ? picked : null;
  // An exact number and a larger one can both take the same checker off; spend the smaller.
  const targets = new Map(steps.filter((s) => s.from === from).sort((a, b) => b.die - a.die).map((s) => [s.to, s.die]));

  const tap = (point: number) => {
    const die = targets.get(point);
    if (die !== undefined && from !== null) {
      const next = move({ from, die });
      if (next) play(next.hit !== null ? "capture" : "move");
      setPicked(null);
    } else if (sources.has(point)) {
      setPicked(point === from ? null : point);
      play("tap");
    }
  };

  const moved = rolled !== null && dice.length < (rolled[0] === rolled[1] ? 4 : 2);
  const faces = rolled && !rolling ? (rolled[0] === rolled[1] ? [rolled[0], rolled[0], rolled[0], rolled[0]] : rolled) : thrown.length ? thrown : [6, 6];
  const used = (i: number) => rolled !== null && !rolling && (rolled[0] === rolled[1] ? i >= dice.length : !dice.includes(faces[i]));

  const news = outcome ? "" : rolling ? "Clatter, clatter…"
    : hit !== null ? `Bonk! ${players[hit].name} is on the bar.`
    : !rolled ? (men[turn].includes(BAR) ? "You’re on the bar. Roll to get back in." : turn ? "Walk to the top right, then off." : "Walk to the bottom right, then off.")
    : !steps.length ? (dice.length ? (moved ? "Nothing else can move." : "Nothing can move. Bad luck.") : "All dice played.")
    : from === BAR ? "Bring your checker in from the bar."
    : from !== null ? "Now tap a glowing point." : "Tap a checker to move.";

  const height = "calc(var(--room) - 4.75rem)";
  return (
    <GameTable state={state} underway={underway} undo={moved ? undo : undefined} prompt={!rolled ? "roll the dice" : steps.length ? "move your checkers" : "press done"}
      notes={men.map((m, seat) => <p key={seat} className="font-display text-xl leading-none font-bold tabular-nums">{pipsLeft(m)} <span className="text-base">pips to go</span></p>) as [React.ReactNode, React.ReactNode]}>
      <div className="max-w-full" style={{ width: `min(100vw - 3rem, ${height} * ${WIDE / TALL}, 780px)` }}>
        <div className="relative rounded-xl bg-[#8f5f39]" style={{ aspectRatio: `${WIDE} / ${TALL}` }}>
          <svg viewBox={`0 0 ${WIDE} ${TALL}`} className="absolute inset-0 size-full" aria-hidden>
            <rect x="6" y="6" width={6 * COLUMN + 4} height={TALL - 12} rx="3" fill="#f3e2c4" /> <rect x={BAR_LEFT + COLUMN - 2} y="6" width={6 * COLUMN + 4} height={TALL - 12} rx="3" fill="#f3e2c4" />
            <rect x={TRAY_LEFT} y="6" width="20" height={TALL / 2 - 10} rx="4" fill="#c5d9ea" /> <rect x={TRAY_LEFT} y={TALL / 2 + 4} width="20" height={TALL / 2 - 10} rx="4" fill="#f0c6be" />
            {Array.from({ length: 24 }, (_, i) => {
              const point = i + 1;
              const [x, base, tip] = [leftOf(point), point <= 12 ? TALL - 6 : 6, point <= 12 ? TALL - 100 : 100];
              return <path key={point} d={`M${x + 0.8} ${base}h${COLUMN - 1.6}L${x + COLUMN / 2} ${tip}z`} fill={point % 2 ? "#c98f7f" : "#9dbb8a"} />;
            })}
          </svg>

          {Array.from({ length: 24 }, (_, i) => {
            const mine = turn ? flip(i + 1) : i + 1;
            const [canGo, canLand] = [sources.has(mine) && from !== BAR, targets.has(mine)];
            const here = men.map((m, seat) => m.filter((p) => (seat ? flip(p) : p) === i + 1).length);
            return (
              <button key={i} disabled={!canGo && !canLand} onClick={() => tap(mine)} aria-pressed={from === mine}
                aria-label={`Point ${i + 1}, ${here[0] ? `${here[0]} of player 1` : here[1] ? `${here[1]} of player 2` : "empty"}${canLand ? ", move here" : ""}`}
                className={`absolute rounded-md ${canLand ? "z-20 animate-pulse bg-[#ffd76a]/70 outline-2 outline-[#e8a92f]" : canGo ? "hover:bg-white/45" : ""}`}
                style={{ left: across(leftOf(i + 1)), width: across(COLUMN), height: down(104), top: i < 12 ? down(TALL - 110) : down(6) }} />
            );
          })}
          {targets.has(OFF) && (
            <button onClick={() => tap(OFF)} aria-label="Take the checker off the board" className="absolute z-20 animate-pulse rounded-md bg-[#ffd76a]/75 outline-2 outline-[#e8a92f]"
              style={{ left: across(TRAY_LEFT), width: across(20), height: down(TALL / 2 - 10), top: down(turn ? 6 : TALL / 2 + 4) }} />
          )}

          {([0, 1] as const).flatMap((seat) => men[seat].map((point, id) => {
            const stack = men[seat].flatMap((p, other) => (p === point ? [other] : []));
            const nth = stack.indexOf(id);
            const [x, y] = spot(seat, point, nth, stack.length);
            const top = nth === stack.length - 1;
            const lit = seat === turn && top && !outcome && sources.has(point);
            return (
              <motion.span key={`${seat}${id}`} initial={false} animate={{ left: across(x), top: down(y), scaleY: point === OFF ? 0.32 : 1 }} transition={{ type: "spring", stiffness: 170, damping: 22 }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={{ width: across(SIZE), zIndex: 10 + nth }}>
                <Token seat={seat} className={`w-full rounded-full drop-shadow-[0_2px_1px_rgb(60_35_20/0.35)] ${lit && from === point ? "outline-4 outline-[#ffd76a]" : lit && from === null ? "outline-2 outline-[#e8a92f]" : ""}`} />
              </motion.span>
            );
          }))}
        </div>

        <div className="mt-2 flex min-h-16 items-center justify-between gap-2 rounded-xl bg-cream px-3 py-2 text-lid-ink sm:px-5">
          <div className="flex gap-1.5 sm:gap-2.5">{faces.map((value, i) => <Die key={i} value={value} throws={i < 2 ? throws : 0} dim={(!rolled && !rolling) || used(i)} className="[--die:1.9rem] sm:[--die:2.75rem]" />)}</div>
          <p aria-live="polite" className="min-w-0 flex-1 text-center text-sm leading-tight font-bold sm:text-base">{news}</p>
          {outcome ? null : rolled && !rolling
            ? <button className="key px-4 sm:px-6" disabled={steps.length > 0} onClick={() => { move("done"); play("tap"); }}>Done</button>
            : <button className="key px-4 sm:px-6" disabled={rolling} onClick={() => throwDice(2)}>Roll</button>}
        </div>
      </div>
      <p className="sr-only">{men.map((m, seat) => `${players[seat].name} has ${m.filter((p) => p === OFF).length} of ${CHECKERS} checkers off.`).join(" ")}</p>
    </GameTable>
  );
}
