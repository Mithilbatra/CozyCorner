"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { PassDevice } from "@/components/play/PassDevice";
import { useGame, useTable } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { other, type Seat } from "../types";
import { createGuessWho, playGuessWho } from "./logic";
import { IDEAS, PEOPLE } from "./people";
import { Portrait } from "./Portrait";

function Card({ who, className = "" }: { who: number; className?: string }) {
  return (
    <figure className={`rounded-2xl bg-butter p-2 text-center shadow-card ${className}`}>
      <Portrait person={PEOPLE[who]} className="w-full rounded-xl bg-cream" /> <figcaption className="font-display pt-1.5 text-xl leading-tight font-bold">{PEOPLE[who].name}</figcaption>
    </figure>
  );
}

export default function GuessWhoGame() {
  const { state, move, underway } = useGame(createGuessWho, playGuessWho);
  const { first } = useTable();
  const players = usePlayers();
  /** Whose secret card is being looked at. Both players see theirs before the first question. */
  const [looker, setLooker] = useState<Seat | null>(first);
  const [dealing, setDealing] = useState(true);
  const [shown, setShown] = useState(false);
  const [naming, setNaming] = useState(false);
  const [suspect, setSuspect] = useState<number | null>(null);
  const [asked, setAsked] = useState(0);
  const { secrets, down, turn, outcome } = state;
  const rival = other(turn);

  const hide = () => {
    setShown(false);
    if (dealing && looker === first) setLooker(other(first));
    else { setLooker(null); setDealing(false); }
  };
  const tap = (who: number) => {
    if (naming) { setSuspect(who); play("tap"); }
    else if (move({ flip: who })) play("flip");
  };
  const endTurn = () => { move("done"); setNaming(false); setSuspect(null); setAsked(asked + 1); play("tap"); };
  const left = down.map((d) => PEOPLE.length - d.length);

  return (
    <GameTable state={looker === null ? state : { ...state, turn: looker }} underway={underway} prompt={looker !== null ? "look at your card" : naming ? "who is it?" : "ask a yes or no question"}
      notes={left.map((n, seat) => <p key={seat} className="font-display text-2xl leading-none font-bold tabular-nums">{n} <span className="text-base">{n === 1 ? "face up" : "faces up"}</span></p>) as [React.ReactNode, React.ReactNode]}>
      {looker !== null && !shown ? (
        <PassDevice to={looker} onReady={() => { setShown(true); play("flip"); }}>
          {dealing ? "Your secret person is waiting. Remember who it is." : "Here’s your chance to check your own card."}
        </PassDevice>
      ) : looker !== null ? (
        <div className="flex w-[min(calc(100vw-3rem),460px)] flex-col items-center gap-4 rounded-2xl bg-cream px-6 py-8 text-center text-lid-ink">
          <h2 className="text-3xl">You are…</h2>
          <motion.div initial={{ rotateY: 90 }} animate={{ rotateY: 0 }}><Card who={secrets[looker]} className="w-48" /></motion.div>
          <p className="max-w-[34ch]">Answer {players[other(looker)].name}’s questions as if you were {PEOPLE[secrets[looker]].name}. Only say yes or no.</p>
          <button className="key px-7 text-lg" onClick={hide}>Hide my card</button>
        </div>
      ) : (
        <div className="flex w-[min(calc(100vw-3rem),calc((var(--room)-10rem)*1.36),760px)] max-w-full flex-col gap-3 text-lid-ink max-lg:w-[min(calc(100vw-3rem),640px)]">
          {outcome && (
            <div className="flex items-center justify-center gap-5 rounded-2xl bg-cream py-3">
              {([0, 1] as const).map((seat) => <div key={seat} className="text-center"><p className="mb-1.5 text-sm font-bold">{players[seat].name} was</p><Card who={secrets[seat]} className="mx-auto w-24" /></div>)}
            </div>
          )}
          <div role="group" aria-label={`${players[turn].name}’s board`} className={`grid grid-cols-4 gap-1.5 rounded-xl p-2 min-[520px]:grid-cols-6 sm:gap-2 ${turn ? "bg-p2" : "bg-p1"}`}>
            {PEOPLE.map((person, who) => {
              const isDown = down[turn].includes(who);
              return (
                <button key={person.name} disabled={!!outcome} onClick={() => tap(who)} aria-pressed={naming ? suspect === who : isDown} aria-label={`${person.name}${isDown ? ", turned down" : ""}`} className="relative [perspective:500px]">
                  <motion.span className="relative block origin-bottom [transform-style:preserve-3d]" initial={false} animate={{ rotateX: isDown ? 180 : 0, y: isDown ? "-50%" : "0%", scaleY: isDown ? 0.5 : 1 }} transition={{ duration: 0.35 }}>
                    <span className={`block rounded-lg bg-cream p-1 [backface-visibility:hidden] ${suspect === who && naming ? "outline-4 outline-berry" : ""}`}>
                      <Portrait person={person} className="w-full rounded-md bg-butter/50" /> <span className="font-display block truncate pt-0.5 text-sm leading-tight font-bold sm:text-base">{person.name}</span>
                    </span>
                    <span className={`absolute inset-0 rounded-lg [transform:rotateX(180deg)] [backface-visibility:hidden] ${turn ? "bg-p2-deep" : "bg-p1-deep"}`} />
                  </motion.span>
                </button>
              );
            })}
          </div>
          {!outcome && (
            <div className="flex flex-col items-center gap-3 rounded-2xl bg-cream px-4 py-3 text-center">
              {naming ? (
                <>
                  <p className="font-bold">{suspect === null ? `Tap the person you think ${players[rival].name} is.` : `Is ${players[rival].name} really ${PEOPLE[suspect].name}? A wrong guess loses the game.`}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button className="key px-6" disabled={suspect === null} onClick={() => move({ guess: suspect! })}>{suspect === null ? "Final answer" : `It’s ${PEOPLE[suspect].name}!`}</button>
                    <button className="key key-plain px-5" onClick={() => { setNaming(false); setSuspect(null); }}>Keep asking</button>
                  </div>
                </>
              ) : (
                <>
                  <p><b>Ask {players[rival].name} out loud,</b> then tap faces to turn them down. Stuck? “{IDEAS[asked % IDEAS.length]}”</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button className="key px-6" onClick={endTurn}>End my turn</button>
                    <button className="key key-plain px-5" onClick={() => setNaming(true)}>I know who it is!</button>
                  </div>
                  <p className="text-sm">Forgot your person? {players.map((p, seat) => <button key={p.id} className="ml-3 min-h-8 font-bold underline underline-offset-2" onClick={() => setLooker(seat as Seat)}>{p.name}, check your card</button>)}</p>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </GameTable>
  );
}
