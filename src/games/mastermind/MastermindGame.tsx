"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { PassDevice } from "@/components/play/PassDevice";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { other } from "../types";
import { COLOURS, createMastermind, PEGS, playPegs, type Guess } from "./logic";

/** Each peg has its own shape too, so colour alone never decides a guess. */
const LOOKS = [
  { name: "coral heart", fill: "#e58b7f", edge: "#b9574f", mark: "M50 70C32 58 30 48 34 41c4-6 12-6 16 1 4-7 12-7 16-1 4 7 2 17-16 29z" },
  { name: "yellow star", fill: "#f4cf74", edge: "#b98427", mark: "M50 28l7 14 15 2-11 10 3 15-14-7-14 7 3-15-11-10 15-2z" },
  { name: "green leaf", fill: "#9dc087", edge: "#5d7f4f", mark: "M32 68C28 42 44 30 70 32c2 26-12 40-38 36zM32 68l24-23" },
  { name: "blue drop", fill: "#7fafd6", edge: "#3f7099", mark: "M50 28c10 14 16 22 16 30a16 16 0 0 1-32 0c0-8 6-16 16-30z" },
  { name: "purple moon", fill: "#a994d6", edge: "#6b57a3", mark: "M56 28a22 22 0 1 0 14 34 20 20 0 0 1-14-34z" },
  { name: "brown bean", fill: "#b08560", edge: "#6f4c31", mark: "M50 30c13 0 20 9 20 20s-7 20-20 20-20-9-20-20 7-20 20-20zM52 31c-10 12 8 24-3 38" },
];

const Peg = ({ colour }: { colour: number }) => {
  const { fill, edge, mark } = LOOKS[colour];
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
      <circle cx="50" cy="52" r="46" fill={edge} /> <circle cx="50" cy="48" r="44" fill={fill} />
      <path d={mark} fill="#fffaf0" fillOpacity=".85" stroke={edge} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

const EMPTY: (number | null)[] = Array(PEGS).fill(null);

export default function MastermindGame() {
  const { state, move, underway } = useGame(createMastermind, playPegs);
  const players = usePlayers();
  const [row, setRow] = useState(EMPTY);
  /** Which stage the person now holding the screen has tapped through to. */
  const [opened, setOpened] = useState<"hide" | "crack" | null>(null);
  const stage = state.code ? "crack" : "hide";
  const breaker = other(state.maker);
  const full = !row.includes(null);
  const repeated = !state.code && !state.repeats && full && new Set(row).size < PEGS;

  const add = (colour: number) => {
    const gap = row.indexOf(null);
    if (gap < 0) return;
    setRow(row.with(gap, colour));
    play("tap");
  };
  const submit = () => {
    if (full && move(row as number[])) play(state.code ? "flip" : "match");
    setRow(EMPTY);
  };

  const slots = (
    <div className="flex gap-2">
      {row.map((colour, i) => (
        <button key={i} onClick={() => setRow(row.with(i, null))} disabled={colour === null} aria-label={`Slot ${i + 1}, ${colour === null ? "empty" : `${LOOKS[colour].name}, tap to remove`}`}
          className="size-12 rounded-full border-[3px] border-dashed border-lid-ink/30 enabled:border-transparent sm:size-13">
          {colour !== null && <motion.span className="block" initial={{ scale: 0.3 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 20 }}><Peg colour={colour} /></motion.span>}
        </button>
      ))}
    </div>
  );
  const palette = (
    <div role="group" aria-label="Colours" className="flex justify-center gap-1.5 sm:gap-2.5">
      {Array.from({ length: COLOURS }, (_, colour) => (
        <button key={colour} onClick={() => add(colour)} disabled={full} aria-label={LOOKS[colour].name} className="size-12 rounded-full transition-transform enabled:hover:scale-110 disabled:opacity-50 sm:size-13">
          <Peg colour={colour} />
        </button>
      ))}
    </div>
  );

  const sheet = "w-[min(calc(100vw-3rem),500px)] rounded-2xl bg-cream px-4 py-5 text-lid-ink sm:px-7";
  return (
    <GameTable state={state} underway={underway}
      prompt={stage === "hide" ? "choose a secret code" : `crack the code. ${state.max - state.guesses.length} ${state.max - state.guesses.length === 1 ? "guess" : "guesses"} left`}
      notes={[0, 1].map((seat) => <p key={seat} className="font-bold">{seat === state.maker ? "Code maker" : "Code breaker"}</p>) as [React.ReactNode, React.ReactNode]}>
      {opened !== stage && !state.outcome ? (
        stage === "hide" ? (
          <PassDevice to={state.maker} onReady={() => setOpened("hide")}>You’re about to pick a secret row of four pegs.</PassDevice>
        ) : (
          <PassDevice to={breaker} onReady={() => setOpened("crack")}>The code is hidden. You get {state.max} guesses to work it out.</PassDevice>
        )
      ) : stage === "hide" ? (
        <div className={`${sheet} flex flex-col items-center gap-5 py-8`}>
          <h2 className="text-2xl">Your secret code</h2>
          <p className="text-center">Tap colours to fill the row. {state.repeats ? "Repeats are allowed." : "Use four different colours."}</p>
          {slots}
          {palette}
          <p aria-live="polite" className="min-h-6 font-bold">{repeated && "No repeats this time. Tap a peg to swap it."}</p>
          <button className="key px-7 text-lg" disabled={!full || repeated} onClick={submit}>Hide it</button>
        </div>
      ) : (
        <div className={sheet}>
          <div className="mb-3 flex items-center justify-center gap-2 rounded-xl bg-pink py-2.5" aria-label={state.outcome ? `The code was ${state.code!.map((c) => LOOKS[c].name).join(", ")}` : "The secret code, hidden"}>
            {state.code!.map((colour, i) => (
              <span key={i} className="grid size-10 place-items-center">
                {state.outcome ? (
                  <motion.span initial={{ rotateY: 90 }} animate={{ rotateY: 0 }} transition={{ delay: i * 0.15 }}><Peg colour={colour} /></motion.span>
                ) : (
                  <span className="font-display grid size-9 place-items-center rounded-full bg-berry pt-0.5 text-xl font-bold text-cream">?</span>
                )}
              </span>
            ))}
          </div>
          {state.guesses.length === 0 ? (
            <p className="py-4 text-center">No guesses yet. {players[breaker].name}, start with a hunch.</p>
          ) : (
            <ol className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {state.guesses.map((guess, i) => <Row key={i} n={i + 1} guess={guess} />)}
            </ol>
          )}
          {!state.outcome && (
            <div className="mt-4 flex flex-col items-center gap-3 border-t-2 border-dashed border-lid-ink/20 pt-4">
              <div className="flex flex-wrap items-center justify-center gap-4">
                {slots}
                <button className="key" disabled={!full} onClick={submit}>Check</button>
              </div>
              {palette}
              <p className="flex flex-wrap justify-center gap-x-5 text-sm">
                <span className="inline-flex items-center gap-1.5"><Dot exact /> right colour, right place</span>
                <span className="inline-flex items-center gap-1.5"><Dot /> right colour, wrong place</span>
              </p>
            </div>
          )}
        </div>
      )}
    </GameTable>
  );
}

const Dot = ({ exact }: { exact?: boolean }) => <span className={`inline-block size-3.5 rounded-full border-[3px] border-berry ${exact ? "bg-berry" : ""}`} />;

const Row = ({ n, guess }: { n: number; guess: Guess }) => (
  <motion.li initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 border-b border-lid-ink/10 py-1">
    <span className="w-5 text-right font-bold tabular-nums">{n}</span>
    <span className="flex flex-1 gap-1" aria-label={guess.pegs.map((c) => LOOKS[c].name).join(", ")}>
      {guess.pegs.map((c, i) => <span key={i} className="size-8"><Peg colour={c} /></span>)}
    </span>
    <span className="grid grid-cols-2 gap-1" role="img" aria-label={`${guess.exact} in the right place, ${guess.near} in the wrong place`}>
      {Array.from({ length: PEGS }, (_, i) => i < guess.exact ? <Dot key={i} exact /> : i < guess.exact + guess.near ? <Dot key={i} /> : <span key={i} className="m-1 size-1.5 rounded-full bg-lid-ink/20" />)}
    </span>
  </motion.li>
);
