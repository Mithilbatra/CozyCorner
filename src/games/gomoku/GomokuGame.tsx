"use client";

import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { SQUARE_BOARD, useGame } from "@/components/play/table";
import { play } from "@/lib/sound";
import { createGomoku, placeStone, SIZE } from "./logic";

const STARS = [[3, 3], [3, 11], [7, 7], [11, 3], [11, 11]];

const Stone = ({ black, ...svg }: { black: boolean } & React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 100" aria-hidden {...svg}>
    <ellipse cx="50" cy="56" rx="44" ry="42" fill="#5f3a1f" opacity=".35" />
    <circle cx="50" cy="50" r="44" fill={black ? "#2f252b" : "#d8c7ad"} /> <circle cx="50" cy="46" r="41" fill={black ? "#4e4048" : "#fffaf0"} />
    <path d="M24 40a28 28 0 0 1 24-20" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity={black ? 0.35 : 0.95} />
  </svg>
);

export default function GomokuGame() {
  const { state, move, undo, underway } = useGame(createGomoku, placeStone);

  return (
    <GameTable state={state} underway={underway} undo={undo} prompt={`place a ${state.turn === state.black ? "black" : "white"} stone`}
      notes={[0, 1].map((seat) => (
        <p key={seat} className="flex items-center justify-center gap-1.5 font-bold"><Stone black={seat === state.black} className="size-5" /> {seat === state.black ? "Black" : "White"}</p>
      )) as [React.ReactNode, React.ReactNode]}>
      <div className={`${SQUARE_BOARD} relative aspect-square rounded-lg bg-[#e8c48f]`}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full" aria-hidden>
          <path d={Array.from({ length: SIZE }, (_, i) => `M.5 ${i + 0.5}H${SIZE - 0.5}M${i + 0.5} .5V${SIZE - 0.5}`).join("")} stroke="#8a5f3a" strokeWidth=".045" fill="none" />
          {STARS.map(([x, y]) => <circle key={`${x}${y}`} cx={x + 0.5} cy={y + 0.5} r=".11" fill="#8a5f3a" />)}
        </svg>
        <div className="relative grid size-full grid-cols-15">
          {state.cells.map((seat, at) => {
            const black = (seat ?? state.turn) === state.black;
            const won = state.line?.indexOf(at) ?? -1;
            return (
              <button key={at} disabled={seat !== null || !!state.outcome} onClick={() => move(at) && play("move")}
                aria-label={`Row ${Math.floor(at / SIZE) + 1}, column ${(at % SIZE) + 1}, ${seat === null ? "empty" : `${black ? "black" : "white"} stone`}`}
                className="group/point relative min-w-0 p-[4%]">
                {seat === null ? (
                  <Stone black={black} className="size-full opacity-0 group-enabled/point:group-hover/point:opacity-45" />
                ) : (
                  <motion.span className={`block size-full transition-opacity duration-500 ${state.line && won < 0 ? "opacity-45" : ""}`} initial={{ scale: 1.5, opacity: 0 }}
                    animate={won >= 0 ? { scale: [1, 1.18, 1], opacity: 1 } : { scale: 1, opacity: 1 }} transition={won >= 0 ? { duration: 0.5, delay: 0.15 + won * 0.1 } : { duration: 0.16 }}>
                    <Stone black={black} className="size-full" />
                    {won >= 0 ? <span className="absolute inset-0 rounded-full border-3 border-[#e8a92f] shadow-[0_0_10px_#ffd76a]" /> : state.last === at && <span className="absolute inset-[36%] rounded-full bg-p1" />}
                  </motion.span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </GameTable>
  );
}
