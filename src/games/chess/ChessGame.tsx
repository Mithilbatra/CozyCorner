"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FlipVertical2 } from "lucide-react";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { Modal } from "@/components/ui/Modal";
import { play } from "@/lib/sound";
import type { Seat } from "../types";
import { ChessPiece } from "./ChessPiece";
import { createChess, legalMoves, playChess, seatOf, type ChessMove, type ChessState, type PieceSymbol, type Square } from "./logic";

const FILES = "abcdefgh";
const SQUARES = Array.from({ length: 64 }, (_, i) => `${FILES[i % 8]}${8 - Math.floor(i / 8)}` as Square);
const NAMES: Record<PieceSymbol, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const PROMOTIONS: PieceSymbol[] = ["q", "r", "b", "n"];

export default function ChessGame() {
  const { state, move, undo, underway } = useGame((first) => createChess(first), playChess);
  const [selected, setSelected] = useState<Square | null>(null);
  const [promoting, setPromoting] = useState<ChessMove | null>(null);
  const [flipped, setFlipped] = useState(false);

  const white = state.turn === state.first;
  const targets = selected ? legalMoves(state, selected) : [];
  const pieceOn = (square: Square) => state.pieces.find((p) => p.square === square);

  const commit = (m: ChessMove) => {
    const next = move(m);
    setSelected(null);
    setPromoting(null);
    if (next && !next.outcome) play(next.check ? "check" : next.captured.length > state.captured.length ? "capture" : "move");
  };

  const tap = (square: Square) => {
    if (state.outcome) return;
    const target = targets.find((m) => m.to === square);
    if (selected && target) {
      if (target.promotion) setPromoting({ from: selected, to: square });
      else commit({ from: selected, to: square });
      return;
    }
    const mine = pieceOn(square)?.color === (white ? "w" : "b");
    setSelected(mine && square !== selected ? square : null);
    if (mine) play("tap");
  };

  const place = (square: Square) => {
    const col = FILES.indexOf(square[0]);
    const row = 8 - Number(square[1]);
    return flipped ? { x: `${(7 - col) * 100}%`, y: `${(7 - row) * 100}%` } : { x: `${col * 100}%`, y: `${row * 100}%` };
  };

  const checked = state.check && state.pieces.find((p) => p.type === "k" && p.color === (white ? "w" : "b"))?.square;

  return (
    <GameTable
      state={state}
      underway={underway}
      undo={() => { setSelected(null); undo(); }}
      prompt={state.check ? "your king is in check!" : `move a ${white ? "white" : "black"} piece`}
      notes={[<Captured key={0} state={state} seat={0} />, <Captured key={1} state={state} seat={1} />]}
      tools={<button className="key key-plain" onClick={() => setFlipped(!flipped)}><FlipVertical2 size={18} /> Flip board</button>}
      aside={<Moves san={state.san} />}
    >
      <div className="relative aspect-square w-[min(calc(100vw-3rem),calc(100dvh-15.5rem),680px)] min-w-[280px] overflow-hidden rounded-xl">
        <div className="grid size-full grid-cols-8">
          {(flipped ? SQUARES.toReversed() : SQUARES).map((square, i) => {
            const dark = (FILES.indexOf(square[0]) + Number(square[1])) % 2 === 1;
            const piece = pieceOn(square);
            const target = targets.some((m) => m.to === square);
            const fresh = state.last?.from === square || state.last?.to === square;
            return (
              <button
                key={square}
                onClick={() => tap(square)}
                aria-label={`${square}${piece ? `, ${piece.color === "w" ? "white" : "black"} ${NAMES[piece.type]}` : ""}${target ? ", legal move" : ""}`}
                aria-pressed={selected === square}
                className={`relative ${dark ? "bg-[#f8ecd2]" : "bg-[#9dbb8c]"} focus-visible:z-10 focus-visible:-outline-offset-4`}
              >
                {fresh && <span className="absolute inset-0 bg-[#f4c542]/45" />}
                {selected === square && <span className="absolute inset-0 bg-[#e58b7f]/60" />}
                {checked === square && <span className="absolute inset-0 bg-[radial-gradient(circle,#d63f3f_15%,transparent_72%)]" />}
                {target && (
                  <span className={`absolute z-20 ${piece ? "inset-[5%] rounded-full border-[5px] border-[#b4505a]/75" : "inset-[35%] rounded-full bg-[#b4505a]/60"}`} />
                )}
                {i % 8 === 0 && <span className="absolute top-0.5 left-1 text-[11px] font-bold text-[#46332c]/65">{square[1]}</span>}
                {i > 55 && <span className="absolute right-1 bottom-0 text-[11px] font-bold text-[#46332c]/65">{square[0]}</span>}
              </button>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-0">
          <AnimatePresence initial={false}>
            {state.pieces.map((p) => (
              <motion.div
                key={p.id}
                className="absolute top-0 left-0 size-[12.5%] p-[0.7%]"
                initial={{ ...place(p.square), opacity: 0 }}
                animate={{ ...place(p.square), opacity: 1, scale: selected === p.square ? 1.12 : 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ type: "spring", stiffness: 330, damping: 30 }}
              >
                <ChessPiece type={p.type} color={p.color} className="size-full drop-shadow-[0_3px_1px_rgb(70_40_20/0.28)]" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <Modal open={promoting !== null} onClose={() => setPromoting(null)} title="Your pawn made it! What will it become?">
        <div className="grid grid-cols-4 gap-3">
          {PROMOTIONS.map((type) => (
            <button key={type} className="rounded-2xl bg-sage p-2 font-bold text-lid-ink capitalize hover:brightness-105" onClick={() => promoting && commit({ ...promoting, promotion: type })}>
              <ChessPiece type={type} color={white ? "w" : "b"} /> {NAMES[type]}
            </button>
          ))}
        </div>
      </Modal>
    </GameTable>
  );
}

function Captured({ state, seat }: { state: ChessState; seat: Seat }) {
  const taken = state.captured.filter((p) => seatOf(state, p.color) !== seat).toSorted((a, b) => VALUE[b.type] - VALUE[a.type]);
  return (
    <>
      <p className="text-sm font-bold">{state.first === seat ? "White" : "Black"}</p>
      {taken.length > 0 && (
        <div className="flex flex-wrap justify-center" aria-label={`Captured: ${taken.map((p) => NAMES[p.type]).join(", ")}`}>
          {taken.map((p, i) => <ChessPiece key={i} {...p} className="-mx-0.5 size-6" />)}
        </div>
      )}
    </>
  );
}

function Moves({ san }: { san: string[] }) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    // Braces matter: newer browsers return a promise from scrollTo, which React would treat as a cleanup.
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [san.length]);
  return (
    <section aria-label="Move history" className="rounded-2xl border-2 border-line bg-card p-3">
      <h2 className="text-base">Moves</h2>
      {san.length === 0 ? (
        <p className="mt-1 text-sm text-soft">White opens. Every move lands here.</p>
      ) : (
        <ol ref={list} className="mt-1 max-h-44 overflow-y-auto text-[15px] tabular-nums">
          {Array.from({ length: Math.ceil(san.length / 2) }, (_, i) => (
            <li key={i} className="grid grid-cols-[2rem_1fr_1fr] rounded px-1 even:bg-paper">
              <span className="text-soft">{i + 1}.</span>
              <span className="font-bold">{san[i * 2]}</span>
              <span className="font-bold">{san[i * 2 + 1]}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
