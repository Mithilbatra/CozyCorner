"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Timer } from "lucide-react";
import { GameTable } from "@/components/play/GameTable";
import { PassDevice } from "@/components/play/PassDevice";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { other } from "../types";
import { createCategories, isReview, LONGEST, playCategories, pointsFor, roundOf, startsWith, total } from "./logic";

const Letter = ({ children }: { children: string }) => (
  <motion.span initial={{ rotate: -25, scale: 0.4 }} animate={{ rotate: -4, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 13 }}
    className="font-display grid size-16 shrink-0 place-items-center rounded-2xl bg-berry pt-1 text-5xl leading-none font-bold text-cream sm:size-20 sm:text-6xl">{children}</motion.span>
);

/** One player's go. Counts down to a fixed moment, so a sleeping tab can't buy extra time. */
function Sheet({ letter, topics, seconds, onDone }: { letter: string; topics: string[]; seconds: number; onDone: (answers: string[]) => void }) {
  const [answers, setAnswers] = useState(() => topics.map(() => ""));
  const [ends] = useState(() => Date.now() + seconds * 1000);
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    const timer = setInterval(() => {
      const next = Math.max(0, Math.ceil((ends - Date.now()) / 1000));
      if (next === 0) { play("bust"); onDone(answers); return; }
      if (next !== left && next <= 5) play("tap");
      setLeft(next);
    }, 200);
    return () => clearInterval(timer);
  }); // `onDone` and `answers` change as they type, so re-arm with whichever render is current.

  return (
    <form className="flex w-[min(calc(100vw-3rem),620px)] flex-col gap-3 rounded-2xl bg-cream px-4 py-5 text-lid-ink sm:px-7" onSubmit={(e) => { e.preventDefault(); play("match"); onDone(answers); }}>
      <div className="flex items-center gap-4">
        <Letter>{letter}</Letter>
        <div className="flex-1">
          <p role="timer" className={`font-display flex items-center gap-1.5 text-2xl font-bold tabular-nums ${left <= 10 ? "text-berry" : ""}`}><Timer size={24} aria-hidden /> {left} {left === 1 ? "second" : "seconds"}</p>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-lid-ink/12"><div className={`h-full rounded-full transition-[width] duration-300 ${left <= 10 ? "bg-berry" : "bg-sage-deep"}`} style={{ width: `${(left / seconds) * 100}%` }} /></div>
        </div>
      </div>
      <div className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
        {topics.map((topic, i) => {
          const wrong = answers[i].trim() !== "" && !startsWith(answers[i], letter);
          return (
            <label key={topic} className="font-bold">{topic}
              <input value={answers[i]} maxLength={LONGEST} autoFocus={i === 0} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint={i === topics.length - 1 ? "done" : "next"} aria-invalid={wrong}
                onChange={(e) => setAnswers(answers.with(i, e.target.value))}
                onKeyDown={(e) => { const next = e.currentTarget.form!.querySelectorAll("input")[i + 1]; if (e.key === "Enter" && next) { e.preventDefault(); next.focus(); } }}
                placeholder={`${letter}…`} className={`mt-1 w-full rounded-xl border-2 bg-white px-3.5 py-2.5 text-lg font-bold placeholder:font-normal placeholder:text-lid-ink/50 ${wrong ? "border-berry" : "border-lid-ink/25"}`} />
            </label>
          );
        })}
      </div>
      <button className="key mt-1 self-center px-7 text-lg">Done!</button>
    </form>
  );
}

export default function CategoriesGame() {
  const { state, move, underway } = useGame(createCategories, playCategories);
  const players = usePlayers();
  const [opened, setOpened] = useState("");
  const { turn, answers, letters, topics, scores, seconds, struck, outcome } = state;
  const round = Math.min(roundOf(state), letters.length - 1);
  const [letter, list] = [letters[round], topics[round]];
  const reviewing = isReview(state);
  const now = `${round}-${turn}`;
  const points = pointsFor(state);

  return (
    <GameTable state={state} underway={underway} prompt={reviewing ? "check the answers together" : opened === now ? `everything starts with ${letter}` : "get ready to write"}
      notes={scores.map((s, seat) => <p key={seat} className="font-display text-2xl leading-none font-bold tabular-nums">{total(s)} <span className="text-base">points</span></p>) as [React.ReactNode, React.ReactNode]}>
      {reviewing ? (
        <div className="w-[min(calc(100vw-3rem),680px)] max-w-full rounded-2xl bg-cream px-3 py-5 text-lid-ink sm:px-6">
          <div className="mb-3 flex items-center gap-4"><Letter>{letter}</Letter><p className="leading-snug">{outcome ? "The final round, answer by answer." : "Not convinced by an answer? Tap it to cross it out. Tap again to forgive."}</p></div>
          <table className="w-full table-fixed text-left">
            <thead><tr><th className="w-[27%] pb-1"><span className="sr-only">Topic</span></th>{players.map((p, seat) => <th key={p.id} className="truncate px-1.5 pb-1 text-lg">{p.name} <span className="tabular-nums">+{total(points[seat])}</span></th>)}</tr></thead>
            <tbody>
              {list.map((topic, i) => (
                <tr key={topic} className="border-t-2 border-lid-ink/10">
                  <th className="py-1.5 pr-1 text-sm leading-tight font-bold break-words sm:text-base">{topic}</th>
                  {([0, 1] as const).map((seat) => {
                    const answer = answers[seat]![i];
                    const [worth, out] = [points[seat][i], struck[seat][i]];
                    const open = startsWith(answer, letter) && answer !== "";
                    return (
                      <td key={seat} className="px-1 py-1.5">
                        <button disabled={!open || !!outcome} aria-pressed={out} onClick={() => { if (move({ strike: seat, topic: i })) play("scribble"); }}
                          aria-label={`${players[seat].name}: ${answer || "no answer"}, ${worth} points${out ? ", crossed out" : ""}`}
                          className={`flex min-h-11 w-full items-center gap-1.5 rounded-lg px-2 py-1 text-left leading-tight ${worth === 10 ? "bg-sage" : worth === 5 ? "bg-butter" : "bg-lid-ink/8"}`}>
                          <span className={`min-w-0 flex-1 break-words ${out || (answer && !open) ? "line-through opacity-70" : ""}`}>{answer || "–"}</span> <b className="tabular-nums">{worth}</b>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {!outcome && <div className="mt-4 text-center"><button className="key px-7 text-lg" onClick={() => { move("score"); play("match"); }}>{round + 1 < letters.length ? "Bank these points" : "Add up the scores"}</button></div>}
        </div>
      ) : opened === now ? (
        <Sheet key={now} letter={letter} topics={list} seconds={seconds} onDone={(mine) => move({ answers: mine })} />
      ) : (
        <PassDevice to={turn} onReady={() => setOpened(now)}>
          {letters.length > 1 && `Round ${round + 1} of ${letters.length}. `}{answers[other(turn)] ? `${players[other(turn)].name} is done. You get the same letter.` : "One letter, six topics."} The clock starts when you tap, and you have {seconds} seconds.
        </PassDevice>
      )}
    </GameTable>
  );
}
