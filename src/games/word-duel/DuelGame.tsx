"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { LetterKeys, type Mark } from "@/components/play/LetterKeys";
import { PassDevice } from "@/components/play/PassDevice";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { other } from "../types";
import { createDuel, finished, isWord, markGuess, playDuel, solved, TRIES } from "./logic";

const TILE: Record<Mark, string> = { hit: "bg-sage-deep border-sage-deep text-cream", near: "bg-butter border-butter-deep text-lid-ink", miss: "bg-lid-ink/20 border-transparent text-lid-ink" };
const RANK: Record<Mark, number> = { miss: 0, near: 1, hit: 2 };

/** Letters the player has typed so far fill the next row. Marks are read out as well as coloured. */
function Grid({ guesses, answer, typing = "", shake = 0, className }: { guesses: string[]; answer: string; typing?: string; shake?: number; className: string }) {
  return (
    <div className={`grid grid-rows-6 gap-1.5 ${className}`}>
      {Array.from({ length: TRIES }, (_, row) => {
        const guess = guesses[row];
        const marks = guess ? markGuess(guess, answer) : null;
        const letters = guess ?? (row === guesses.length ? typing : "");
        return (
          <motion.div key={row === guesses.length ? `${row}-${shake}` : row} role="img" aria-label={guess ? [...guess].map((l, i) => `${l} ${marks![i]}`).join(", ") : letters || "empty row"}
            className="grid grid-cols-5 gap-1.5" initial={false} animate={row === guesses.length && shake ? { x: [0, -8, 8, -6, 6, 0] } : {}} transition={{ duration: 0.35 }}>
            {Array.from({ length: 5 }, (_, i) => (
              <motion.span key={`${i}${guess ? "done" : ""}`} initial={guess ? { rotateX: 90 } : false} animate={{ rotateX: 0 }} transition={{ delay: i * 0.14, duration: 0.25 }}
                className={`font-display grid aspect-square place-items-center rounded-lg border-2 pt-[6%] text-[1.35em] leading-none font-bold uppercase ${marks ? TILE[marks[i]] : letters[i] ? "border-lid-ink/50" : "border-lid-ink/20"}`}>{letters[i] ?? ""}</motion.span>
            ))}
          </motion.div>
        );
      })}
    </div>
  );
}

export default function DuelGame() {
  const { state, move, underway } = useGame(createDuel, playDuel);
  const players = usePlayers();
  const [typing, setTyping] = useState("");
  const [shake, setShake] = useState(0);
  const [note, setNote] = useState("");
  /** Seats that have tapped through to their own board. */
  const [opened, setOpened] = useState(-1);
  const { answer, guesses, turn, outcome } = state;
  const mine = guesses[turn];
  const rival = other(turn);
  const theirs = guesses[rival];
  const rivalDone = finished(theirs, answer);
  /** The first player's finished board stays up until they've had a look at it. */
  const [admired, setAdmired] = useState(false);
  const resting = rivalDone && !outcome && !admired;

  const marks: Record<string, Mark> = {};
  if (!resting) for (const guess of mine) markGuess(guess, answer).forEach((mark, i) => { const l = guess[i].toUpperCase(); if (!marks[l] || RANK[mark] > RANK[marks[l]]) marks[l] = mark; });

  const no = (why: string) => { setNote(why); setShake(shake + 1); play("undo"); };
  const enter = () => {
    if (typing.length < 5) return no("Five letters, please.");
    if (!isWord(typing)) return no(`“${typing.toUpperCase()}” isn’t in our dictionary.`);
    const next = move(typing);
    if (next) play(solved(next.guesses[turn], answer) ? "match" : "flip");
    setTyping("");
    setNote("");
  };

  const verdict = (seat: 0 | 1) => (solved(guesses[seat], answer) ? `${guesses[seat].length} ${guesses[seat].length === 1 ? "guess" : "guesses"}` : guesses[seat].length === TRIES ? "Out of tries" : null);

  return (
    <GameTable state={resting ? { ...state, turn: rival } : state} underway={underway} prompt={resting ? "that’s you done" : "find the five-letter word"}
      notes={([0, 1] as const).map((seat) => <p key={seat} className="font-bold">{verdict(seat) ?? (seat === turn ? `Guess ${Math.min(mine.length + 1, TRIES)} of ${TRIES}` : "Waiting")}</p>) as [React.ReactNode, React.ReactNode]}>
      {outcome ? (
        <div className="w-[min(calc(100vw-3rem),620px)] rounded-2xl bg-cream px-4 py-6 text-center text-lid-ink sm:px-8">
          <p className="font-bold">The word was</p> <p className="font-display mb-5 text-4xl font-bold uppercase">{answer}</p>
          <div className="grid grid-cols-2 gap-5 sm:gap-10">
            {([0, 1] as const).map((seat) => <div key={seat}><p className="mb-2 truncate font-bold">{players[seat].name}: {verdict(seat)}</p><Grid guesses={guesses[seat]} answer={answer} className="text-sm sm:text-xl" /></div>)}
          </div>
        </div>
      ) : resting ? (
        <div className="flex w-[min(calc(100vw-3rem),520px)] flex-col items-center gap-4 rounded-2xl bg-cream px-4 py-6 text-center text-lid-ink">
          <Grid guesses={theirs} answer={answer} className="w-[min(100%,calc((var(--room)-13rem)*0.82),19rem)] text-xl" />
          <p aria-live="polite" className="text-lg font-bold">{solved(theirs, answer) ? `Got it in ${theirs.length}! Keep a straight face.` : <>Out of tries. It was <span className="uppercase">{answer}</span>. Not a word to {players[turn].name}!</>}</p>
          <button className="key px-7 text-lg" onClick={() => setAdmired(true)}>Hide my board</button>
        </div>
      ) : opened !== turn ? (
        <PassDevice to={turn} onReady={() => setOpened(turn)}>
          {rivalDone ? <>Same word, fresh board. {solved(theirs, answer) ? `${players[rival].name} needed ${theirs.length} ${theirs.length === 1 ? "guess" : "guesses"}.` : `${players[rival].name} couldn’t find it.`}</> : <>You go first. {players[rival].name} gets the same word afterwards, so keep it to yourself.</>}
        </PassDevice>
      ) : (
        <div className="flex w-[min(calc(100vw-3rem),560px)] flex-col items-center gap-3 rounded-2xl bg-cream px-2.5 py-5 text-lid-ink sm:px-6">
          <Grid guesses={mine} answer={answer} typing={typing} shake={shake} className="w-[min(100%,calc((var(--room)-16.5rem)*0.84),19rem)] text-xl max-lg:w-[min(70%,17rem)]" />
          <p aria-live="polite" className="min-h-6 text-center font-bold">{note}</p>
          <LetterKeys marks={marks} onLetter={(l) => { if (typing.length < 5) setTyping(typing + l.toLowerCase()); }} onDelete={() => setTyping(typing.slice(0, -1))} onEnter={enter} />
        </div>
      )}
    </GameTable>
  );
}
