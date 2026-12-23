"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pip } from "@/components/art/Pip";
import { GameTable } from "@/components/play/GameTable";
import { LetterKeys, type Mark } from "@/components/play/LetterKeys";
import { PassDevice } from "@/components/play/PassDevice";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { other } from "../types";
import { cleanWord, createHangman, isShown, MAX_LENGTH, playHangman, type HangmanMove } from "./logic";

const HUES = [["#e58b7f", "#b9574f"], ["#7fafd6", "#3f7099"], ["#f4cf74", "#b98427"], ["#9dc087", "#5d7f4f"], ["#b7a5e0", "#6b57a3"]];
const field = "w-full rounded-xl border-2 border-lid-ink/25 bg-white px-4 py-3 text-lg font-bold text-lid-ink placeholder:font-normal placeholder:text-lid-ink/60";

/** Pip floats on one balloon per wrong guess allowed. Each miss pops one, until he lands on his cushion. */
function Balloons({ left, max }: { left: number; max: number }) {
  return (
    <div role="img" aria-label={`Pip is holding ${left} of ${max} balloons`} className="relative mx-auto aspect-[26/18] w-[min(100%,calc(var(--room)*0.55),21rem)]">
      <svg viewBox="0 0 260 180" className="absolute inset-0 size-full" aria-hidden><ellipse cx="130" cy="170" rx="62" ry="9" fill="#b9574f" /><ellipse cx="130" cy="165" rx="60" ry="10" fill="#e58b7f" /></svg>
      <motion.div className="absolute inset-0" initial={false} animate={{ y: `${(left / max) * -22}%` }} transition={{ type: "spring", stiffness: 60, damping: 12 }}>
        <svg viewBox="0 0 260 180" overflow="visible" className="absolute inset-0 size-full" aria-hidden>
          <AnimatePresence initial={false}>
            {Array.from({ length: left }, (_, i) => {
              // Fill from the middle out, so the outer balloons pop first and he hangs straight.
              const place = max / 2 + (i % 2 ? -1 : 1) * Math.ceil(i / 2);
              const angle = (place / (max - 1) - 0.5) * 2.5;
              const reach = place % 2 ? 42 : 60;
              const [x, y] = [130 + Math.sin(angle) * reach * 1.7, 116 - Math.cos(angle) * reach * 0.9];
              const [fill, edge] = HUES[place % HUES.length];
              return (
                <motion.g key={i} exit={{ scale: 1.7, opacity: 0 }} transition={{ duration: 0.16 }} style={{ transformBox: "fill-box", transformOrigin: "50% 30%" }}>
                  <path d={`M${x} ${y + 21}Q${(x + 130) / 2} ${y + 34} 130 116`} fill="none" stroke="#46332c" strokeWidth="1.3" opacity=".55" />
                  <path d={`M${x - 4} ${y + 24}h8l-4-6z`} fill={edge} /> <ellipse cx={x} cy={y} rx="16" ry="20" fill={fill} stroke={edge} strokeWidth="1.5" />
                  <path d={`M${x - 9} ${y - 4}q1-8 7-10`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
                </motion.g>
              );
            })}
          </AnimatePresence>
        </svg>
        <Pip mood={left ? "happy" : "lost"} className="absolute top-[61%] left-1/2 h-[32%] -translate-x-1/2 text-lid-ink" />
      </motion.div>
    </div>
  );
}

function WordForm({ onReady }: { onReady: (move: Extract<HangmanMove, { word: string }>) => void }) {
  const [word, setWord] = useState("");
  const [hint, setHint] = useState("");
  const clean = cleanWord(word);
  return (
    <form className="flex w-[min(calc(100vw-3rem),460px)] flex-col gap-4 rounded-2xl bg-cream px-6 py-8 text-lid-ink" onSubmit={(e) => { e.preventDefault(); if (clean) onReady({ word, hint }); }}>
      <h2 className="text-center text-3xl">Your secret word</h2>
      <label className="font-bold">Word or short phrase
        <input className={`${field} mt-1.5 uppercase placeholder:normal-case`} value={word} maxLength={MAX_LENGTH} onChange={(e) => setWord(e.target.value)} autoComplete="off" autoCorrect="off" spellCheck={false} autoFocus placeholder="Something sneaky" aria-describedby="word-help" />
      </label>
      <p id="word-help" className="-mt-2 text-sm">{word.trim() && !clean ? "Letters only, please, and at least two of them. Spaces, hyphens and apostrophes are fine." : `Up to ${MAX_LENGTH} letters. Spaces and hyphens are shown for free.`}</p>
      <label className="font-bold">Clue, if you’re feeling kind
        <input className={`${field} mt-1.5`} value={hint} maxLength={40} onChange={(e) => setHint(e.target.value)} autoComplete="off" placeholder="It lives in the kitchen" />
      </label>
      <button className="key mt-2 self-center px-7 text-lg" disabled={!clean}>Hide it</button>
    </form>
  );
}

export default function HangmanGame() {
  const { state, move, underway } = useGame(createHangman, playHangman);
  const players = usePlayers();
  const { word, hint, setter, guessed, misses, max, found, turn, outcome } = state;
  /** Which secret screen has been tapped through: writing the word, then guessing it. */
  const [opened, setOpened] = useState<"" | "write" | "guess">("");
  const stage = setter === null ? null : word === null ? "write" : "guess";

  const marks = Object.fromEntries(guessed.map((letter): [string, Mark] => [letter, word!.includes(letter) ? "hit" : "miss"]));
  const guess = (letter: string) => {
    const next = move({ letter });
    if (next) play(next.misses > misses ? "bust" : "match");
  };

  const left = max - misses;
  const last = guessed.at(-1);
  const hits = last ? [...word!].filter((c) => c === last).length : 0;
  const news = !last ? (setter === null ? "Find a letter and you go again." : `${left} wrong guesses and Pip lands on his cushion.`)
    : hits ? (hits === 1 ? `Yes, one ${last}.` : `Yes, ${hits} of the letter ${last}.`)
    : left ? `Pop! No ${last}. ${left} ${left === 1 ? "balloon" : "balloons"} left.` : `Pop! No ${last}. That was the last balloon.`;

  const longest = Math.max(...(word ?? "").split(" ").map((w) => w.length));

  return (
    <GameTable state={state} underway={underway} prompt={stage === "write" ? "make up a word" : "guess a letter"}
      notes={players.map((p, seat) => setter === null
        ? <p key={p.id} className="font-display text-2xl leading-none font-bold tabular-nums">{found[seat]} <span className="text-base">{found[seat] === 1 ? "letter" : "letters"}</span></p>
        : <p key={p.id} className="font-bold">{seat === setter ? "Word maker" : "Guesser"}</p>) as [React.ReactNode, React.ReactNode]}>
      {stage && opened !== stage && !outcome ? (
        <PassDevice to={turn} onReady={() => setOpened(stage)}>
          {stage === "write" ? `Make up a word for ${players[other(turn)].name} to guess.` : `${players[other(turn)].name} has hidden a word. Go and find it.`}
        </PassDevice>
      ) : word === null ? (
        <WordForm onReady={(m) => { if (move(m)) play("scribble"); }} />
      ) : (
        <div className="flex w-[min(calc(100vw-3rem),620px)] flex-col items-center gap-3 rounded-2xl bg-cream px-3 pt-4 pb-5 text-lid-ink sm:px-6">
          <Balloons left={left} max={max} />
          <p className="font-bold">{hint || "No clue. Good luck!"}</p>
          <div role="group" aria-label={`The word so far: ${[...word].map((c) => (c === " " ? "space" : isShown(state, c) ? c : "blank")).join(", ")}`} className="flex flex-wrap justify-center gap-x-5 gap-y-2"
            style={{ "--tile": `min(2.6rem, calc((min(100vw - 3rem, 620px) - 2.5rem) / ${longest} - 4px))` } as React.CSSProperties}>
            {word.split(" ").map((part, w) => (
              <span key={w} className="flex gap-1">
                {[...part].map((char, i) => {
                  const shown = isShown(state, char);
                  const missed = shown && /[A-Z]/.test(char) && !guessed.includes(char);
                  return (
                    <span key={i} aria-hidden className={`font-display grid h-[calc(var(--tile)*1.2)] w-(--tile) place-items-center text-[calc(var(--tile)*0.72)] leading-none font-bold ${/[A-Z]/.test(char) ? "border-b-4 border-lid-ink/40" : ""} ${missed ? "text-berry" : ""}`}>
                      {shown && <motion.span className="block" initial={{ y: -14, scale: 0.4, opacity: 0 }} animate={{ y: outcome && !missed ? [0, -12, 0] : 0, scale: 1, opacity: 1 }} transition={{ type: outcome ? "tween" : "spring", duration: 0.45, delay: outcome ? i * 0.07 : 0, stiffness: 420, damping: 16 }}>{char}</motion.span>}
                    </span>
                  );
                })}
              </span>
            ))}
          </div>
          <p aria-live="polite" className="min-h-6 text-center">{news}</p>
          <LetterKeys marks={marks} onLetter={guess} once disabled={!!outcome} />
        </div>
      )}
    </GameTable>
  );
}
