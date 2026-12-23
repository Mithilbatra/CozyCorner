"use client";

import { motion } from "framer-motion";
import { Token } from "@/components/art/Token";
import { Die, useDice } from "@/components/play/dice";
import { GameTable } from "@/components/play/GameTable";
import { SQUARE_BOARD, useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import type { Seat } from "../types";
import { createLudo, HOME, movable, playLudo, SAFE, squareOf, START, TRACK, YARD } from "./logic";

const STEP = 0.16;
const STAR = "M0-.34L.1-.12.33-.1.15.05.21.28 0 .16-.21.28-.15.05-.33-.1-.1-.12z";
const HUES = { p1: "#e58b7f", p2: "#7fafd6", sage: "#b9cfa9", butter: "#f7da8c" };

/** Middle of a token's resting place, in board squares from the top left. */
function spot(seat: Seat, token: number, steps: number): [number, number] {
  if (steps === YARD) return [(seat ? 9 : 0) + 1.9 + (token % 2) * 2.2, (seat ? 0 : 9) + 1.9 + Math.floor(token / 2) * 2.2];
  const [row, col] = squareOf(seat, steps);
  return [col + 0.5, row + 0.5];
}
const percent = (squares: number) => `${(squares / 15) * 100}%`;

export default function LudoGame() {
  const { state, move, underway } = useGame(createLudo, playLudo);
  const players = usePlayers();
  const { dice, throws, rolling, throwDice } = useDice(([roll]) => { if (move({ roll })?.stuck) play("undo"); });
  const { tokens, die, turn, stuck, moved, sixes } = state;
  const open = movable(state);

  const all = ([0, 1] as const).flatMap((seat) => tokens[seat].map((steps, token) => ({ seat, token, steps, home: spot(seat, token, steps) })));
  const go = (token: number) => {
    const next = move({ token });
    if (next) play(next.moved!.captured ? "capture" : next.moved!.to === HOME ? "match" : "move");
  };

  const name = (seat: Seat) => players[seat].name;
  const news = rolling ? "Clatter, clatter…"
    : stuck?.threeSixes ? `Three sixes! Too lucky, ${name(stuck.seat)}. Turn over.`
    : stuck ? `${name(stuck.seat)} rolled ${stuck.die}. Nothing to move${stuck.seat === turn ? ", but roll again" : ""}.`
    : die !== null ? `Move ${die}. Tap a glowing token.`
    : moved?.captured ? `Bonk! ${name(moved.seat)} sent ${moved.captured > 1 ? `${moved.captured} tokens` : "a token"} back.`
    : moved?.to === HOME ? "One home, safe and smug."
    : tokens[turn].every((steps) => steps === YARD || steps === HOME) ? "Roll a six to leave your yard."
    : "Roll, then pick a token to walk.";

  return (
    <GameTable state={state} underway={underway} prompt={die !== null ? `move ${die}` : sixes || (moved?.again && moved.seat === turn && !stuck) ? "roll again" : "roll the die"}
      notes={tokens.map((mine, seat) => <p key={seat} className="font-display text-2xl leading-none font-bold tabular-nums">{mine.filter((s) => s === HOME).length} <span className="text-base">of 4 home</span></p>) as [React.ReactNode, React.ReactNode]}>
      <div className={`${SQUARE_BOARD} relative aspect-square overflow-hidden rounded-2xl bg-cream text-lid-ink`}>
        <svg viewBox="0 0 15 15" className="absolute inset-0 size-full" aria-hidden>
          <path d="M0 0h6v6H0z" fill={HUES.sage} /> <path d="M9 0h6v6H9z" fill={HUES.p2} /> <path d="M0 9h6v6H0z" fill={HUES.p1} /> <path d="M9 9h6v6H9z" fill={HUES.butter} />
          <rect x="9.7" y=".7" width="4.6" height="4.6" rx=".8" fill="#fffaf0" /> <rect x=".7" y="9.7" width="4.6" height="4.6" rx=".8" fill="#fffaf0" />
          {([0, 1] as const).flatMap((seat) => [0, 1, 2, 3].map((token) => { const [x, y] = spot(seat, token, YARD); return <circle key={`${seat}${token}`} cx={x} cy={y} r=".78" fill={seat ? HUES.p2 : HUES.p1} opacity=".4" />; }))}
          {[1, 2, 3, 4, 5].flatMap((i) => [[7, i, HUES.p2], [7, 14 - i, HUES.p1], [i, 7, HUES.sage], [14 - i, 7, HUES.butter]].map(([x, y, fill]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill as string} opacity={x === 7 ? 1 : 0.45} />))}
          {TRACK.map(([row, col], i) => {
            const start = START.indexOf(i);
            return (
              <g key={i}>
                <rect x={col} y={row} width="1" height="1" fill={start === 0 ? HUES.p1 : start === 1 ? HUES.p2 : "transparent"} stroke="#46332c" strokeOpacity=".22" strokeWidth=".045" />
                {SAFE.includes(i) && <path d={STAR} transform={`translate(${col + 0.5} ${row + 0.52})`} fill={start < 0 ? "#c4933a" : "#fffaf0"} opacity={start < 0 ? 0.65 : 0.9} />}
              </g>
            );
          })}
          <path d="M7 1h1v5H7zM7 9h1v5H7zM7 2h1M7 3h1M7 4h1M7 5h1M7 10h1M7 11h1M7 12h1M7 13h1" fill="none" stroke="#46332c" strokeOpacity=".22" strokeWidth=".045" />
          <path d="M6 6h3L7.5 7.5z" fill={HUES.p2} /> <path d="M6 9h3L7.5 7.5z" fill={HUES.p1} /> <path d="M6 6v3l1.5-1.5z" fill={HUES.sage} /> <path d="M9 6v3L7.5 7.5z" fill={HUES.butter} />
        </svg>

        <div className="absolute top-0 left-0 flex size-[40%] flex-col items-center justify-center gap-2 sm:gap-4">
          <Die value={dice[0] ?? 6} throws={throws} className="[--die:2.75rem] sm:[--die:4rem]" />
          <button className="key px-4 sm:px-7 sm:text-xl" disabled={rolling || die !== null || !!state.outcome} onClick={() => throwDice(1)}>Roll</button>
        </div>
        <p aria-live="polite" className="absolute right-0 bottom-0 grid size-[40%] place-items-center p-2 text-center text-[13px] leading-snug font-bold sm:p-5 sm:text-lg">{news}</p>

        {all.map(({ seat, token, steps, home }) => {
          const sharing = steps === YARD ? [] : all.filter((t) => t.steps !== YARD && String(t.home) === String(home));
          const place = sharing.findIndex((t) => t.seat === seat && t.token === token);
          const nudge = sharing.length > 1 ? (place - (sharing.length - 1) / 2) * 0.3 : 0;
          const can = turn === seat && open.includes(token);
          const walked = moved?.seat === seat && moved.token === token && moved.to === steps;
          // Walk the track square by square, then settle. Captured tokens wait to be bumped before going home.
          const path = walked ? Array.from({ length: moved.from === YARD ? 1 : steps - moved.from }, (_, i) => spot(seat, token, moved.from === YARD ? 0 : moved.from + 1 + i)) : [];
          const wait = moved && moved.seat !== seat && steps === YARD ? (moved.to - Math.max(moved.from, 0)) * STEP : 0;
          const x = path.length ? [null, ...path.map(([px], i) => percent(px + (i === path.length - 1 ? nudge : 0)))] : percent(home[0] + nudge);
          const y = path.length ? [null, ...path.map(([, py]) => percent(py))] : percent(home[1]);
          return (
            <motion.button key={`${seat}${token}`} disabled={!can} onClick={() => go(token)}
              aria-label={`Player ${seat + 1}, token ${token + 1}, ${steps === YARD ? "in the yard" : steps === HOME ? "home" : `${steps} steps on`}`}
              className={`absolute w-[8%] -translate-x-1/2 -translate-y-1/2 rounded-full ${can ? "z-20" : "z-10"}`} initial={false}
              animate={{ left: x, top: y, scale: sharing.length > 1 ? 0.72 : steps === YARD ? 1.15 : 0.86 }}
              transition={{ duration: path.length ? path.length * STEP : 0.4, ease: path.length ? "linear" : "easeOut", delay: wait, scale: { duration: 0.2 } }}>
              {can && <span className="absolute -inset-[14%] animate-ping rounded-full bg-[#ffd76a] opacity-70 [animation-duration:1.4s]" />}
              <Token seat={seat} className={`relative w-full drop-shadow-[0_2px_2px_rgb(60_35_20/0.4)] ${can ? "rounded-full outline-3 outline-[#ffd76a]" : ""}`} />
            </motion.button>
          );
        })}
      </div>
    </GameTable>
  );
}
