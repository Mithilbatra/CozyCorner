"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { PassDevice } from "@/components/play/PassDevice";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { other } from "../types";
import { canDraw, canPass, createEights, fits, isEight, playEights, SUITS, topOf } from "./logic";
import { nameOf, PlayingCard, Suit } from "./PlayingCard";

export default function EightsGame() {
  const { state, move, underway } = useGame(createEights, playEights);
  const players = usePlayers();
  /** The turn whose player has tapped through the pass screen. */
  const [opened, setOpened] = useState(-1);
  /** An eight waiting for its new suit. */
  const [eight, setEight] = useState<number | null>(null);
  const { hands, stock, suit, turn, turns, last, outcome } = state;
  const top = topOf(state);
  const them = other(turn);
  const hand = [...hands[turn]].sort((a, b) => a - b);
  const playable = hand.some((card) => fits(state, card));

  const put = (card: number, newSuit?: number) => {
    if (isEight(card) && newSuit === undefined) { setEight(card); play("tap"); return; }
    setEight(null);
    if (move({ card, suit: newSuit })) play("flip");
  };

  const story = !last ? "The cards are dealt. Match the suit or the number."
    : last.card === null ? `${players[last.seat].name} ${last.drew ? "drew a card and passed" : "had to pass"}.`
    : `${players[last.seat].name} played the ${nameOf(last.card)}${isEight(last.card) ? ` and chose ${SUITS[suit]}` : ""}.`;

  return (
    <GameTable state={state} underway={underway} prompt={opened !== turns ? "take the screen" : eight !== null ? "choose a suit" : playable ? "play a card" : canDraw(state) ? "draw a card" : "nothing fits, so pass"}
      notes={hands.map((h, seat) => <p key={seat} className="font-display text-2xl leading-none font-bold tabular-nums">{h.length} <span className="text-base">{h.length === 1 ? "card!" : "cards"}</span></p>) as [React.ReactNode, React.ReactNode]}>
      {opened !== turns && !outcome ? (
        <PassDevice to={turn} onReady={() => setOpened(turns)}>{story}</PassDevice>
      ) : (
        <div className="flex w-[min(calc(100vw-3rem),720px)] max-w-full flex-col items-center gap-4 rounded-2xl bg-sage px-3 py-5 text-lid-ink sm:px-6">
          {!outcome && (
            <div role="img" aria-label={`${players[them].name} holds ${hands[them].length} cards`} className="flex justify-center pl-4">
              {hands[them].map((_, i) => <PlayingCard key={i} className="-ml-4 w-8 shrink-0 sm:w-10" />)}
            </div>
          )}
          <div className="flex items-center justify-center gap-5 sm:gap-8">
            <button className="relative w-20 rounded-xl transition-transform enabled:hover:-translate-y-1 disabled:opacity-60 sm:w-24" disabled={!canDraw(state) || eight !== null} onClick={() => { if (move("draw")) play("move"); }}
              aria-label={`Draw a card. ${stock.length} left`}>
              <PlayingCard className="absolute top-1.5 left-1.5 w-full" /> <PlayingCard className={`relative w-full ${!playable && canDraw(state) ? "rounded-xl outline-4 outline-[#ffd76a]" : ""}`} />
              <span className="absolute -right-3 -bottom-2 rounded-full bg-cream px-2 text-sm font-bold tabular-nums">{stock.length}</span>
            </button>
            <motion.div key={top} role="img" aria-label={`On the pile: ${nameOf(top)}`} className="w-20 sm:w-24" initial={{ y: 40, rotate: -14, scale: 1.15 }} animate={{ y: 0, rotate: 3, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
              <PlayingCard card={top} className="w-full drop-shadow-[0_4px_4px_rgb(60_35_20/0.3)]" />
            </motion.div>
            <div className="w-20 text-center text-sm font-bold">
              <Suit suit={suit} className="mx-auto w-11" /> {SUITS[suit]} to match
            </div>
          </div>
          <div className="flex min-h-14 flex-wrap items-center justify-center gap-2 text-center">
            {outcome ? <p className="font-bold">{hand.length ? `What ${players[turn].name} still had` : "All gone"}</p>
              : eight !== null ? (
                <>
                  <p className="w-full font-bold">An eight! Which suit next?</p>
                  {SUITS.map((name, s) => <button key={name} aria-label={name} onClick={() => put(eight, s)} className="rounded-xl bg-cream p-2.5 shadow-card transition-transform hover:-translate-y-1"><Suit suit={s} className="w-9" /></button>)}
                  <button className="key key-plain px-4" onClick={() => setEight(null)}>Not yet</button>
                </>
              ) : canPass(state) ? <button className="key px-7 text-lg" onClick={() => { if (move("pass")) play("tap"); }}>Pass</button>
              : <p className="font-bold">{playable ? "Tap a raised card, or draw one." : "Nothing fits. Draw a card."}</p>}
          </div>
          <ul className="flex flex-wrap justify-center gap-1.5 pt-3 sm:gap-2" aria-label={outcome ? "Cards left over" : "Your hand"}>
            {hand.map((card) => {
              const can = !outcome && fits(state, card);
              return (
                <motion.li key={card} layout initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                  <button disabled={!can} aria-label={nameOf(card)} onClick={() => put(card)}
                    className={`block w-14 rounded-lg transition-transform sm:w-[4.75rem] ${can ? "-translate-y-2 drop-shadow-[0_5px_4px_rgb(60_35_20/0.35)] hover:-translate-y-4" : outcome ? "" : "opacity-60"} ${eight === card ? "outline-4 outline-berry" : ""}`}>
                    <PlayingCard card={card} className="w-full" />
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      )}
    </GameTable>
  );
}
