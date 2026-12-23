"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CircleQuestionMark, DoorOpen, RotateCcw, Undo2 } from "lucide-react";
import { Buddy } from "@/components/art/Buddy";
import { Modal } from "@/components/ui/Modal";
import { SoundButton } from "@/components/ui/SoundButton";
import { headToHead } from "@/lib/scores";
import { seated, useRoom } from "@/lib/room";
import type { Seat, TurnState } from "@/games/types";
import { useTable } from "./table";

interface Props {
  state: TurnState;
  /** What the current player should do, e.g. "drop a disc". */
  prompt: string;
  /** Moves have been made and nobody has won yet, so leaving would lose something. */
  underway: boolean;
  undo?: () => void;
  /** Per-player line under the name, e.g. captured pieces or boxes won. */
  notes?: [ReactNode, ReactNode];
  /** Extra buttons, e.g. flip board. */
  tools?: ReactNode;
  /** Extra panel, e.g. move history. */
  aside?: ReactNode;
  children: ReactNode;
}

const toolButton =
  "font-display inline-flex h-11 items-center gap-2 rounded-xl px-3 text-[15px] font-bold text-ink hover:bg-ink/10 disabled:opacity-35 disabled:hover:bg-transparent";

/** The dedicated screen every game shares: header, both players, the table, and rules. */
export function GameTable({ state, prompt, underway, undo, notes, tools, aside, children }: Props) {
  const { info, restart, rematch, series } = useTable();
  const room = useRoom();
  const router = useRouter();
  const players = seated(room);
  const [help, setHelp] = useState(false);
  const [leaving, setLeaving] = useState<"exit" | "restart" | null>(null);
  const { wins } = headToHead(room, info.slug);
  const over = state.outcome;

  const leave = (how: "exit" | "restart") => {
    if (how === "exit") router.push("/");
    else restart();
  };

  const player = (seat: Seat) => {
    const active = over ? over.winner === seat : state.turn === seat;
    return (
      <section
        aria-label={players[seat].name}
        className="flex w-full min-w-0 flex-col items-center"
      >
        <div className="relative flex w-full items-end justify-center">
          {active && (
            <motion.span
              key={over ? "won" : "turn"}
              initial={{ opacity: 0, scale: 0.6, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="font-display absolute -top-9 z-10 hidden rounded-2xl rounded-bl-sm bg-card px-3 pt-1.5 pb-1 text-sm font-bold whitespace-nowrap shadow-lift lg:block"
            >
              {over ? "I won!" : "My turn!"}
            </motion.span>
          )}
          <motion.div animate={{ y: active ? [0, -7, 0] : 0 }} transition={active ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : undefined} className={`h-20 overflow-hidden transition-opacity duration-300 sm:h-28 lg:h-44 ${active || over ? "" : "opacity-50"}`}>
            <Buddy avatar={players[seat].avatar} seat={seat} className="h-full" />
          </motion.div>
        </div>
        <div className={`relative z-[1] w-full max-w-56 rounded-2xl border-2 bg-card px-3 py-2 text-center ${active ? (seat ? "border-p2" : "border-p1") : "border-line"}`}>
          <p className="font-display truncate text-lg leading-tight font-bold">{players[seat].name}</p>
          <p className="text-sm text-soft">
            {wins[seat]} {wins[seat] === 1 ? "win" : "wins"} at {info.name}
          </p>
          {series && (
            <p className="font-bold" aria-label={`${series[seat]} of 2 rounds`}>
              {[0, 1].map((i) => <span key={i} className={`mx-0.5 inline-block size-3.5 rounded-full border-2 ${seat ? "border-p2-deep" : "border-p1-deep"} ${i < series[seat] ? (seat ? "bg-p2" : "bg-p1") : ""}`} />)}
            </p>
          )}
          {notes?.[seat] && <div className="mt-1">{notes[seat]}</div>}
        </div>
      </section>
    );
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1320px] flex-col px-3 pb-8 [--room:max(300px,calc(100dvh-15.5rem))] sm:px-6 sm:max-lg:[--room:max(300px,calc(100dvh-25rem))]">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
        <button className={toolButton} onClick={() => (underway ? setLeaving("exit") : leave("exit"))}>
          <DoorOpen size={20} /> Exit
        </button>
        <div className="order-last w-full min-w-0 text-center sm:order-none sm:w-auto sm:flex-1 sm:text-left">
          <h1 className="text-2xl sm:text-3xl">{info.name}</h1>
          <p className="text-[15px] text-soft">{info.goal}</p>
        </div>
        <div className="ml-auto flex items-center">
          {undo && (
            <button className={toolButton} onClick={undo} disabled={!underway} aria-label="Undo">
              <Undo2 size={20} /> <span className="hidden md:inline">Undo</span>
            </button>
          )}
          <button className={toolButton} onClick={() => (underway ? setLeaving("restart") : over ? rematch() : restart())} aria-label="Restart">
            <RotateCcw size={20} /> <span className="hidden md:inline">Restart</span>
          </button>
          <button className={toolButton} onClick={() => setHelp(true)} aria-label="Rules">
            <CircleQuestionMark size={20} /> <span className="hidden md:inline">Rules</span>
          </button>
          <SoundButton className={toolButton} />
        </div>
      </header>

      <div className="grid flex-1 grid-cols-2 content-start items-start gap-x-4 gap-y-4 lg:grid-cols-[150px_minmax(0,1fr)_150px] xl:grid-cols-[200px_minmax(0,1fr)_200px] xl:gap-x-8">
        <div className="flex flex-col items-center gap-5 lg:order-1 lg:pt-12">
          {player(0)}
          {tools && <div className="hidden lg:block">{tools}</div>}
        </div>
        <div className="flex flex-col gap-4 lg:order-3 lg:pt-12">
          {player(1)}
          {aside && <div className="hidden lg:block">{aside}</div>}
        </div>
        <main className="col-span-2 flex min-w-0 flex-col items-center gap-4 lg:order-2 lg:col-span-1">
          <div aria-live="polite" className="font-display flex min-h-12 flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-xl font-bold">
            {over ? (
              <>
                <span>{over.winner === null ? "It’s a draw!" : `${players[over.winner].name} wins!`} {over.reason}.</span>
                <button className="key" onClick={rematch}>{series && Math.max(...series) < 2 ? "Next round" : "Rematch"}</button>
              </>
            ) : (
              <span>
                <span className={`mr-2 inline-block size-3.5 rounded-full ${state.turn ? "bg-p2" : "bg-p1"}`} />
                {players[state.turn].name}, {prompt}
              </span>
            )}
          </div>
          <div className="tabletop w-fit max-w-full rounded-[2rem] p-3 sm:p-5">{children}</div>
          {tools && <div className="mt-3 lg:hidden">{tools}</div>}
          {aside && <div className="mt-2 w-full max-w-md lg:hidden">{aside}</div>}
        </main>
      </div>

      <Modal open={help} onClose={() => setHelp(false)} title={`How to play ${info.name}`}>
        <Rules rules={info.rules} />
        <Link href="/how-to-play" className="mt-5 inline-block font-bold underline decoration-2 underline-offset-4">Rules for every game</Link>
      </Modal>
      <Modal open={leaving !== null} onClose={() => setLeaving(null)} title={leaving === "exit" ? "Leave this game?" : "Start over?"}>
        <p className="text-soft">This game isn’t finished, so it won’t count on the scoreboard.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="key" onClick={() => { if (leaving) leave(leaving); setLeaving(null); }}>
            {leaving === "exit" ? "Leave game" : "Start over"}
          </button>
          <button className="key key-plain" onClick={() => setLeaving(null)}>Keep playing</button>
        </div>
      </Modal>
    </div>
  );
}

export const Rules = ({ rules }: { rules: string[] }) => (
  <ul className="space-y-2.5 leading-relaxed">
    {rules.map((rule) => (
      <li key={rule} className="flex gap-3">
        <span className="mt-2.5 size-2 shrink-0 rounded-full bg-berry" />
        <span className="min-w-0">{rule}</span>
      </li>
    ))}
  </ul>
);
