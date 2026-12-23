"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, DoorOpen } from "lucide-react";
import { Avatar } from "@/components/art/Avatar";
import { GameArt } from "@/components/art/GameArt";
import { Pip } from "@/components/art/Pip";
import { PlayersDialog } from "@/components/room/PlayersDialog";
import { Confetti } from "@/components/ui/Confetti";
import { Modal } from "@/components/ui/Modal";
import { BOARDS } from "@/games/boards";
import { findGame, type GameInfo } from "@/games/registry";
import { other, type Options, type Outcome, type Seat } from "@/games/types";
import { overLine, pick, SETUP_LINES } from "@/lib/messages";
import { addResult, getRoom, seated, useHydrated, usePlayers } from "@/lib/room";
import { headToHead } from "@/lib/scores";
import { play } from "@/lib/sound";
import { CoinToss } from "./CoinToss";
import { TableContext } from "./table";

export function PlayScreen({ slug }: { slug: string }) {
  const info = findGame(slug)!;
  const Board = BOARDS[slug];
  const [options, setOptions] = useState<Options>(() => Object.fromEntries((info.options ?? []).map((o) => [o.key, o.initial])));
  const [first, setFirst] = useState<Seat>(0);
  /** 0 while setting up. Each new round remounts the board, so nothing carries over. */
  const [round, setRound] = useState(0);
  const [over, setOver] = useState<{ outcome: Outcome; line: string } | null>(null);
  const [celebrating, setCelebrating] = useState(false);

  // Let the last move land before the curtain falls.
  useEffect(() => {
    if (!over) return;
    const timer = setTimeout(() => {
      setCelebrating(true);
      play(over.outcome.winner === null ? "draw" : "win");
    }, 1300);
    return () => clearTimeout(timer);
  }, [over]);

  const begin = (starter: Seat) => {
    setOver(null);
    setCelebrating(false);
    setFirst(starter);
    setRound((r) => r + 1);
  };

  const finish = (outcome: Outcome) => {
    addResult(slug, outcome.winner);
    const room = getRoom();
    const names = seated(room).map((p) => p.name);
    const { winner, close } = outcome;
    setOver({
      outcome,
      line: overLine(
        winner === null
          ? null
          : { winner: names[winner], loser: names[other(winner)], close, streak: headToHead(room).current?.count ?? 0 },
      ),
    });
  };

  if (round === 0) {
    return <Setup info={info} options={options} setOptions={setOptions} first={first} setFirst={setFirst} onStart={() => begin(first)} />;
  }

  const rematch = () => begin(other(first));
  return (
    <TableContext value={{ info, options, first, finish, rematch, restart: () => begin(first) }}>
      <Board key={round} />
      <GameOver open={celebrating} over={over} info={info} onClose={() => setCelebrating(false)} onRematch={rematch} />
    </TableContext>
  );
}

function Setup({ info, options, setOptions, first, setFirst, onStart }: {
  info: GameInfo;
  options: Options;
  setOptions: (options: Options) => void;
  first: Seat;
  setFirst: (seat: Seat) => void;
  onStart: () => void;
}) {
  const players = usePlayers();
  const [line] = useState(() => pick(SETUP_LINES));
  const [landed, setLanded] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const hydrated = useHydrated();

  return (
    <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6">
      <Link href="/" className="font-display inline-flex h-11 items-center gap-2 rounded-xl px-3 font-bold hover:bg-ink/10">
        <DoorOpen size={20} /> Back to the shelf
      </Link>
      <div className="mt-2 grid overflow-hidden rounded-[2rem] border-2 border-line bg-card shadow-lift md:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-between gap-4 p-6 text-lid-ink" style={{ background: `var(--color-${info.hue})` }}>
          <GameArt slug={info.slug} className="mx-auto w-full max-w-72" />
          <div>
            <h1 className="text-4xl sm:text-5xl">{info.name}</h1>
            <p className="mt-2 text-lg leading-snug">{info.goal}</p>
          </div>
        </div>
        <div className="flex flex-col gap-6 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Pip className="w-14 shrink-0" />
            <p className="min-h-12 rounded-2xl rounded-bl-sm bg-paper px-4 py-3 font-bold">{hydrated ? line : SETUP_LINES[0]}</p>
          </div>
          {info.options?.map((option) => (
            <Choice key={option.key} label={option.label}>
              {option.choices.map((c) => (
                <Pill key={c.value} name={option.key} checked={options[option.key] === c.value} onPick={() => setOptions({ ...options, [option.key]: c.value })}>
                  {c.label}
                </Pill>
              ))}
            </Choice>
          ))}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Choice label={info.starter ?? "Who goes first?"}>
              {players.map((p, seat) => (
                <Pill key={p.id} name="first" checked={first === seat} onPick={() => { setFirst(seat as Seat); setLanded(null); }}>
                  <Avatar id={p.avatar} className="size-8" /> <span className="max-w-32 truncate">{p.name}</span>
                </Pill>
              ))}
            </Choice>
            <CoinToss onLand={(seat) => { setFirst(seat); setLanded(players[seat].name); }} />
          </div>
          <p aria-live="polite" className="-mt-3 min-h-6 font-bold">{landed && `The coin says ${landed}!`}</p>
          <div className="mt-auto flex flex-wrap items-center gap-4">
            <button className="key px-8 text-xl" onClick={onStart}>Let’s play!</button>
            <button className="font-bold underline decoration-2 underline-offset-4" onClick={() => setEditing(true)}>Change who’s playing</button>
          </div>
        </div>
      </div>
      <PlayersDialog open={editing} onClose={() => setEditing(false)} />
    </div>
  );
}

const Choice = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <fieldset className="min-w-0">
    <legend className="font-display mb-2 text-lg font-bold">{label}</legend>
    <div className="flex flex-wrap gap-2">{children}</div>
  </fieldset>
);

const Pill = ({ name, checked, onPick, children }: { name: string; checked: boolean; onPick: () => void; children: React.ReactNode }) => (
  <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border-2 border-line px-3.5 py-1 font-bold transition-colors has-checked:border-berry has-checked:bg-pink has-checked:text-lid-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-berry">
    <input type="radio" name={name} checked={checked} onChange={onPick} className="sr-only" />
    {children}
    {checked && <Check size={18} aria-hidden />}
  </label>
);

function GameOver({ open, over, info, onClose, onRematch }: {
  open: boolean;
  over: { outcome: Outcome; line: string } | null;
  info: GameInfo;
  onClose: () => void;
  onRematch: () => void;
}) {
  const players = usePlayers();
  if (!over) return null;
  const { winner, reason } = over.outcome;
  const { wins } = headToHead(getRoom(), info.slug);

  return (
    <Modal open={open} onClose={onClose} title={winner === null ? "It’s a draw!" : `${players[winner].name} wins!`} backdrop={winner !== null && <Confetti />}>
      <p className="text-lg text-soft">{reason}.</p>
      <div className="mt-4 flex items-end justify-center gap-6 rounded-3xl bg-paper px-4 pt-6 pb-4">
        {players.map((p, seat) => (
          <div key={p.id} className={`flex min-w-0 flex-1 flex-col items-center gap-1 ${winner === other(seat as Seat) ? "opacity-60" : ""}`}>
            <span className={`relative ${winner === seat ? "hop" : ""}`}>
              {winner === seat && (
                <svg viewBox="0 0 60 36" className="absolute -top-5 left-1/2 z-10 w-12 -translate-x-1/2 -rotate-3" aria-hidden>
                  <path d="M6 32L2 8l15 11L30 3l13 16L58 8l-4 24z" fill="#f4c55a" stroke="#a87a2a" strokeWidth="3" strokeLinejoin="round" />
                </svg>
              )}
              <Avatar id={p.avatar} className="size-20" />
            </span>
            <span className="font-display max-w-full truncate font-bold">{p.name}</span>
            <span className="font-display text-3xl leading-none font-bold tabular-nums">{wins[seat]}</span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-center text-sm text-soft">Wins at {info.name}, head to head</p>
      <p className="mt-4 text-center text-lg font-bold">{over.line}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button className="key px-7" onClick={onRematch}>Rematch</button>
        <Link href="/#games" className="key key-plain">Another game</Link>
        <button className="px-3 font-bold underline decoration-2 underline-offset-4" onClick={onClose}>See the board</button>
      </div>
    </Modal>
  );
}
