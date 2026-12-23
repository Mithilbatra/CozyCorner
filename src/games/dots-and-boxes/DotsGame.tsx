"use client";

import { motion } from "framer-motion";
import { Avatar } from "@/components/art/Avatar";
import { GameTable } from "@/components/play/GameTable";
import { SQUARE_BOARD, useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { createDots, drawLine, horizontal, tally, vertical } from "./logic";

export default function DotsGame() {
  const { state, move, undo, underway } = useGame(createDots, drawLine);
  const players = usePlayers();
  const score = tally(state.boxes);
  const { size } = state;
  const track = `repeat(${size}, 14px minmax(0, 1fr)) 14px`;

  const draw = (line: number) => {
    const next = move(line);
    if (next) play(tally(next.boxes).some((n, seat) => n > score[seat]) ? "match" : "scribble");
  };

  const cell = (i: number) => {
    const row = Math.floor(i / (2 * size + 1));
    const col = i % (2 * size + 1);
    const [r, c] = [row >> 1, col >> 1];
    if (row % 2 === 0 && col % 2 === 0) return <span key={i} className="z-20 size-[18px] -translate-x-0.5 -translate-y-0.5 rounded-full bg-[#46332c]" />;

    if (row % 2 && col % 2) {
      const owner = state.boxes[r * size + c];
      return (
        <span key={i} className="relative">
          {owner !== null && (
            <motion.span initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 16 }}
              className={`absolute -inset-1 grid place-items-center rounded-md ${owner ? "bg-p2/55" : "bg-p1/55"}`}>
              <Avatar id={players[owner].avatar} className="size-[68%]" />
            </motion.span>
          )}
        </span>
      );
    }

    const flat = row % 2 === 0;
    const line = flat ? horizontal(size, r, c) : vertical(size, r, c);
    const owner = state.lines[line];
    return (
      <button key={i} disabled={owner !== null || !!state.outcome} onClick={() => draw(line)}
        aria-label={`${flat ? "Horizontal" : "Vertical"} line, row ${r + 1}, column ${c + 1}${owner === null ? "" : `, drawn by player ${owner + 1}`}`}
        className={`group/line relative z-10 rounded-full before:absolute ${flat ? "before:-inset-y-3.5 before:inset-x-0" : "before:-inset-x-3.5 before:inset-y-0"}`}>
        {owner === null ? (
          <span className={`absolute rounded-full bg-[#46332c]/12 transition-colors group-enabled/line:group-hover/line:opacity-70 ${state.turn ? "group-enabled/line:group-hover/line:bg-p2" : "group-enabled/line:group-hover/line:bg-p1"} ${flat ? "inset-x-0 inset-y-[3px]" : "inset-x-[3px] inset-y-0"}`} />
        ) : (
          <motion.span initial={flat ? { scaleX: 0 } : { scaleY: 0 }} animate={flat ? { scaleX: 1 } : { scaleY: 1 }} transition={{ duration: 0.22 }}
            className={`absolute rounded-full ${flat ? "-inset-x-1 inset-y-[2px] origin-left" : "inset-x-[2px] -inset-y-1 origin-top"} ${owner ? "bg-p2-deep" : "bg-p1-deep"} ${state.last === line ? "outline-3 outline-butter" : ""}`} />
        )}
      </button>
    );
  };

  return (
    <GameTable state={state} underway={underway} undo={undo} prompt="draw a line"
      notes={[<Boxes key={0} n={score[0]} />, <Boxes key={1} n={score[1]} />]}>
      <div className={`${SQUARE_BOARD} aspect-square max-w-[600px] rounded-lg bg-cream p-[6%]`}>
        <div className="grid size-full" style={{ gridTemplateColumns: track, gridTemplateRows: track }}>
          {Array.from({ length: (2 * size + 1) ** 2 }, (_, i) => cell(i))}
        </div>
      </div>
    </GameTable>
  );
}

const Boxes = ({ n }: { n: number }) => <p className="font-display text-2xl leading-none font-bold tabular-nums">{n} <span className="text-base">{n === 1 ? "box" : "boxes"}</span></p>;
