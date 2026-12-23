"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, RotateCw, Shuffle, Trash2 } from "lucide-react";
import { GameTable } from "@/components/play/GameTable";
import { PassDevice } from "@/components/play/PassDevice";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { other, type Seat } from "../types";
import {
  createBattle, emptyFleet, inBattle, isReady, placeShip, playBattle, randomFleet, shipCells, SHIPS, SIZE, sunkShips,
  type BattleState, type Fleet,
} from "./logic";

const CELLS = Array.from({ length: SIZE * SIZE }, (_, i) => i);
const cellName = (at: number) => `${"ABCDEFGHIJ"[Math.floor(at / SIZE)]}${(at % SIZE) + 1}`;
const isUpright = (cells: number[]) => cells[1] - cells[0] === SIZE;

export default function BattleshipGame() {
  const { state, move, underway } = useGame(createBattle, playBattle);
  const battling = inBattle(state);
  const stage = battling ? "battle" : state.turn;
  /** Which stage the person holding the screen has tapped through to. */
  const [opened, setOpened] = useState<Seat | "battle" | null>(null);

  return (
    <GameTable state={state} underway={underway} prompt={battling ? "pick a square to fire at" : "hide your fleet"}>
      {opened !== stage ? (
        stage === "battle" ? (
          <PassDevice to={state.turn} title="Both fleets are hidden" onReady={() => setOpened(stage)}>
            Time for battle. From here on, both of you can look: hidden ships stay off the screen.
          </PassDevice>
        ) : (
          <PassDevice to={state.turn} onReady={() => setOpened(stage)}>Hide your five ships where nobody would think to look.</PassDevice>
        )
      ) : stage === "battle" ? (
        <Battle state={state} fire={(at) => {
          const next = move({ fire: at });
          if (next) play(next.last?.hit ? "boom" : "splash");
        }} />
      ) : (
        <Harbour key={state.turn} onDone={(fleet) => { move({ fleet }); play("match"); }} />
      )}
    </GameTable>
  );
}

const Ship = ({ cells, ghost, sunk }: { cells: number[]; ghost?: "ok" | "bad"; sunk?: boolean }) => {
  const upright = isUpright(cells);
  return (
    <motion.span
      initial={sunk ? { opacity: 0 } : false}
      animate={{ opacity: ghost ? 0.6 : 1 }}
      className="pointer-events-none absolute z-10 p-[0.7%]"
      style={{ left: `${(cells[0] % SIZE) * 10}%`, top: `${Math.floor(cells[0] / SIZE) * 10}%`, width: upright ? "10%" : `${cells.length * 10}%`, height: upright ? `${cells.length * 10}%` : "10%" }}>
      <span className={`flex size-full items-center justify-evenly border-2 ${upright ? "flex-col rounded-t-[45%_30%] rounded-b-lg" : "rounded-l-lg rounded-r-[30%_45%]"} ${ghost === "bad" ? "border-berry bg-pink" : sunk ? "border-[#46332c] bg-[#8b7a72]" : "border-[#6b57a3] bg-lavender"}`}>
        {cells.map((c) => <span key={c} className={`size-1.5 shrink-0 rounded-full sm:size-2 ${sunk ? "bg-[#46332c]" : "bg-cream"}`} />)}
      </span>
    </motion.span>
  );
};

/** One player hides their ships. The draft lives only here until it's locked in. */
function Harbour({ onDone }: { onDone: (fleet: Fleet) => void }) {
  const [fleet, setFleet] = useState<Fleet>(emptyFleet);
  const [ship, setShip] = useState(0);
  const [upright, setUpright] = useState(false);
  const [aim, setAim] = useState<number | null>(null);
  const [nope, setNope] = useState(false);

  const tap = (at: number) => {
    const here = fleet.findIndex((cells) => cells.includes(at));
    if (here >= 0 && here !== ship) {
      setShip(here);
      setUpright(isUpright(fleet[here]));
      return play("tap");
    }
    const next = placeShip(fleet, ship, at, upright);
    setNope(next === fleet);
    if (next === fleet) return;
    setFleet(next);
    play("move");
    const waiting = next.findIndex((cells) => cells.length === 0);
    if (waiting >= 0) setShip(waiting);
  };
  const rotate = () => {
    const turned = fleet[ship].length ? placeShip(fleet, ship, fleet[ship][0], !upright) : null;
    if (turned === fleet) return setNope(true);
    if (turned) setFleet(turned);
    setNope(false);
    setUpright(!upright);
  };

  const preview = aim === null || fleet[ship].length > 0 ? null : shipCells(ship, aim, upright);
  const fits = preview !== null && placeShip(fleet, ship, aim!, upright) !== fleet;
  const small = "key key-plain gap-1.5 px-2.5 text-[15px]";
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl bg-cream p-3 text-lid-ink sm:p-5 lg:flex-row lg:items-stretch">
      <div className="relative grid aspect-square w-[min(calc(100vw-4.5rem),calc(var(--room)-2rem),480px)] max-w-full shrink-0 self-center lg:self-start lg:max-xl:w-[330px] grid-cols-10 rounded-lg bg-[#8fbbd9]" onPointerLeave={() => setAim(null)}>
        {CELLS.map((at) => (
          <button key={at} onClick={() => tap(at)} onPointerEnter={(e) => e.pointerType === "mouse" && setAim(at)} onFocus={() => setAim(at)} aria-label={`${cellName(at)}${fleet.flat().includes(at) ? ", ship" : ""}`} className="border border-[#6695b8]/45 hover:bg-white/25" />
        ))}
        {fleet.map((cells, i) => cells.length > 0 && <Ship key={i} cells={cells} />)}
        {preview && <Ship cells={preview} ghost={fits ? "ok" : "bad"} />}
      </div>
      <div className="flex w-full flex-col min-w-0 gap-3 lg:w-56">
        <h2 className="text-xl">Your fleet</h2>
        <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
          {SHIPS.map(({ name, size }, i) => (
            <button key={name} aria-pressed={ship === i} onClick={() => { setShip(i); if (fleet[i].length) setUpright(isUpright(fleet[i])); }}
              className="flex min-h-11 items-center justify-between gap-2 rounded-xl border-2 border-lid-ink/15 px-3 font-bold aria-pressed:border-berry aria-pressed:bg-pink">
              <span>{name}{fleet[i].length > 0 && <span className="sr-only">, placed</span>}</span>
              <span className="flex gap-0.5">{Array.from({ length: size }, (_, k) => <span key={k} className={`size-2.5 rounded-sm ${fleet[i].length ? "bg-lavender-deep" : "bg-lid-ink/20"}`} />)}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-10 text-[15px] leading-snug">{nope ? "It doesn’t fit there. Try another spot." : isReady(fleet) ? "All hidden. Tap a ship to move it." : `Tap the water to place your ${SHIPS[ship].name}.`}</p>
        <div className="flex flex-wrap gap-1.5">
          <button className={small} onClick={rotate}><RotateCw size={17} /> Turn</button>
          <button className={small} onClick={() => { setFleet(randomFleet()); setNope(false); play("tap"); }}><Shuffle size={17} /> Shuffle</button>
          <button className={small} onClick={() => { setFleet(emptyFleet()); setShip(0); setNope(false); }} aria-label="Clear the board"><Trash2 size={17} /></button>
        </div>
        <button className="key mt-auto text-lg" disabled={!isReady(fleet)} onClick={() => onDone(fleet)}>Ships hidden!</button>
      </div>
    </div>
  );
}

/** Both boards, showing only what both players already know. */
function Battle({ state, fire }: { state: BattleState; fire: (at: number) => void }) {
  const players = usePlayers();
  const turnNumber = state.shots[0].length + state.shots[1].length;
  // Tied to one turn, so it switches itself off the moment a shot is fired.
  const [peekTurn, setPeekTurn] = useState<number | null>(null);
  const peeking = peekTurn === turnNumber && !state.outcome;
  const { last } = state;

  return (
    <div className="w-[min(calc(100vw-3rem),780px)] max-w-full rounded-2xl bg-cream p-3 text-lid-ink sm:p-5">
      <p aria-live="polite" className="font-display mb-3 min-h-7 text-center text-lg font-bold">
        {!last
          ? `${players[state.turn].name} has the first shot.`
          : last.sunk !== null
            ? `${players[last.by].name} sank the ${SHIPS[last.sunk].name}!`
            : `${players[last.by].name} fired at ${cellName(last.at)}: ${last.hit ? "a hit!" : "just water."}`}
      </p>
      <div className="grid justify-items-center gap-5 md:grid-cols-2">
        {([0, 1] as const).map((owner) => {
          const target = owner !== state.turn && !state.outcome;
          const shots = state.shots[other(owner)];
          const fleet = state.fleets[owner]!;
          const sunk = sunkShips(state, owner);
          const visible = fleet.map((_, i) => sunk.includes(i) || !!state.outcome || (peeking && !target));
          return (
            <section key={owner} aria-label={`${players[owner].name}’s waters`} className={`w-full ${target ? "max-md:order-first" : "max-md:w-56"}`}>
              <h2 className="mb-2 flex items-center gap-2 text-lg"><span className={`size-3.5 rounded-full ${owner ? "bg-p2" : "bg-p1"}`} /> {players[owner].name}’s waters</h2>
              <div className={`relative grid aspect-square grid-cols-10 rounded-lg bg-[#8fbbd9] transition-shadow ${target ? "shadow-[0_0_0_5px_var(--color-berry)]" : ""}`}>
                {CELLS.map((at) => {
                  const shot = shots.includes(at);
                  const hit = shot && fleet.some((cells) => cells.includes(at));
                  return (
                    <button key={at} disabled={!target || shot} onClick={() => fire(at)} aria-label={`${cellName(at)}${shot ? (hit ? ", hit" : ", miss") : ""}`}
                      className="relative border border-[#6695b8]/45 enabled:hover:bg-berry/40">
                      {shot && (
                        <motion.svg viewBox="0 0 40 40" className="absolute inset-0 z-20" aria-hidden
                          initial={last?.at === at ? { scale: hit ? 2.4 : 0.2, opacity: 0 } : false} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14 }}>
                          {hit ? (
                            <><path d="M20 3l4 9 10-4-4 10 8 5-10 2 2 10-9-6-7 8-1-11-11-1 9-6-6-9 11 3z" fill="#d6554d" stroke="#863741" strokeWidth="2" strokeLinejoin="round" /><circle cx="20" cy="20" r="5" fill="#ffd76a" /></>
                          ) : (
                            <g fill="none" stroke="#fffaf0" strokeWidth="3"><circle cx="20" cy="20" r="5" fill="#fffaf0" /><circle cx="20" cy="20" r="11" opacity=".65" /></g>
                          )}
                        </motion.svg>
                      )}
                    </button>
                  );
                })}
                {fleet.map((cells, i) => visible[i] && <Ship key={i} cells={cells} sunk={sunk.includes(i)} />)}
              </div>
              <ul className="mt-2 flex flex-wrap gap-x-3 text-sm" aria-label="Fleet">
                {SHIPS.map(({ name }, i) => <li key={name} className={sunk.includes(i) ? "text-berry line-through" : "font-bold"}>{name}{sunk.includes(i) && <span className="sr-only"> sunk</span>}</li>)}
              </ul>
            </section>
          );
        })}
      </div>
      {!state.outcome && (
        <div className="mt-3 text-center">
          <button className="inline-flex min-h-11 items-center gap-2 font-bold underline decoration-2 underline-offset-4" onClick={() => setPeekTurn(peeking ? null : turnNumber)}>
            {peeking ? <><EyeOff size={18} /> Hide my ships</> : <><Eye size={18} /> Show my ships ({players[other(state.turn)].name}, look away)</>}
          </button>
        </div>
      )}
    </div>
  );
}
