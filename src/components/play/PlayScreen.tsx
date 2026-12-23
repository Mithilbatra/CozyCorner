"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { Check, DoorOpen, Minus, Plus, X } from "lucide-react";
import { Avatar } from "@/components/art/Avatar";
import { GameArt } from "@/components/art/GameArt";
import { Pip } from "@/components/art/Pip";
import { TrophyCup } from "@/components/art/TrophyCup";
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
import { earnedTrophies, type Trophy } from "@/lib/trophies";
import { CoinToss } from "./CoinToss";
import { TableContext } from "./table";

export function PlayScreen({ slug }: { slug: string }) {
  const info = findGame(slug)!;
  const Board = BOARDS[slug];
  const [options, setOptions] = useState<Options>(() => Object.fromEntries((info.options ?? []).map((o) => [o.key, o.initial])));
  const [first, setFirst] = useState<Seat>(0);
  /** 0 while setting up. Each new round remounts the board, so nothing carries over. */
  const [round, setRound] = useState(0);
  const [over, setOver] = useState<Over | null>(null);
  const [rounds, setRounds] = useState<[number, number]>([0, 0]);
  const series = options.match === "best3" ? rounds : null;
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
    if (series && outcome.winner !== null) {
      const next = series.with(outcome.winner, series[outcome.winner] + 1) as [number, number];
      setRounds(next);
      if (next[outcome.winner] < 2) return setOver({ outcome, line: "Best of three. Nobody get comfortable." });
    } else if (series) {
      return setOver({ outcome, line: "That round doesn’t count. Go again!" });
    }
    const before = earnedTrophies(getRoom());
    addResult(slug, outcome);
    const room = getRoom();
    const names = seated(room).map((p) => p.name);
    const { winner, close } = outcome;
    setOver({
      outcome,
      trophies: earnedTrophies(room).filter((t) => !before.includes(t)),
      line: overLine(
        winner === null
          ? null
          : { winner: names[winner], loser: names[other(winner)], close, streak: headToHead(room).current?.count ?? 0 },
      ),
    });
  };

  if (round === 0) {
    return <Setup info={info} options={options} setOptions={setOptions} first={first} setFirst={setFirst} onStart={() => begin(info.luckyStart ? (Math.random() < 0.5 ? 0 : 1) : first)} />;
  }

  const rematch = () => {
    if (Math.max(...rounds) === 2) setRounds([0, 0]);
    begin(other(first));
  };
  return (
    <MotionConfig reducedMotion="user">
      <TableContext value={{ info, options, first, series, finish, rematch, restart: () => begin(first) }}>
        <Board key={round} />
        <GameOver open={celebrating} over={over} series={series} info={info} onClose={() => setCelebrating(false)} onRematch={rematch} />
      </TableContext>
    </MotionConfig>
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
              {!option.choices ? (
                <RowsPicker rows={options[option.key] as number[]} onChange={(rows) => setOptions({ ...options, [option.key]: rows })} />
              ) : option.choices.map((c) => (
                <Pill key={c.value} name={option.key} checked={options[option.key] === c.value} onPick={() => setOptions({ ...options, [option.key]: c.value })}>
                  {c.label}
                </Pill>
              ))}
            </Choice>
          ))}
          {info.luckyStart ? <p className="font-bold">{info.luckyStart}</p> : <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Choice label={info.starter ?? "Who goes first?"}>
              {players.map((p, seat) => (
                <Pill key={p.id} name="first" checked={first === seat} onPick={() => { setFirst(seat as Seat); setLanded(null); }}>
                  <Avatar id={p.avatar} className="size-8" /> <span className="max-w-32 truncate">{p.name}</span>
                </Pill>
              ))}
            </Choice>
            <CoinToss onLand={(seat) => { setFirst(seat); setLanded(players[seat].name); }} />
          </div>}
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

const MAX_ROWS = 6;
const MAX_STICKS = 9;

function RowsPicker({ rows, onChange }: { rows: number[]; onChange: (rows: number[]) => void }) {
  const step = "grid size-11 place-items-center rounded-xl hover:bg-paper disabled:opacity-30";
  return (
    <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
      {rows.map((count, row) => (
        <div key={row} role="group" aria-label={`Row ${row + 1}`} className="flex items-center">
          <span className="w-14 text-soft">Row {row + 1}</span>
          <button className={step} aria-label="Fewer sticks" disabled={count <= 1} onClick={() => onChange(rows.with(row, count - 1))}><Minus size={18} /></button>
          <output className="font-display w-7 text-center text-xl font-bold">{count}</output>
          <button className={step} aria-label="More sticks" disabled={count >= MAX_STICKS} onClick={() => onChange(rows.with(row, count + 1))}><Plus size={18} /></button>
          {rows.length > 2 && <button className={`${step} text-soft`} aria-label="Remove row" onClick={() => onChange(rows.toSpliced(row, 1))}><X size={16} /></button>}
        </div>
      ))}
      {rows.length < MAX_ROWS && (
        <button className="min-h-11 rounded-xl border-2 border-dashed border-line px-3 font-bold hover:bg-paper" onClick={() => onChange([...rows, 3])}>Add a row</button>
      )}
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

interface Over {
  outcome: Outcome;
  line: string;
  trophies?: Trophy[];
}

function GameOver({ open, over, series, info, onClose, onRematch }: {
  open: boolean;
  over: Over | null;
  series: [number, number] | null;
  info: GameInfo;
  onClose: () => void;
  onRematch: () => void;
}) {
  const players = usePlayers();
  if (!over) return null;
  const { winner, reason } = over.outcome;
  const wins = series ?? headToHead(getRoom(), info.slug).wins;
  const midSeries = series !== null && Math.max(...series) < 2;
  const name = winner === null ? "" : players[winner].name;
  const title = midSeries
    ? winner === null ? "A drawn round!" : `Round to ${name}!`
    : winner === null ? "It’s a draw!" : series ? `${name} wins the match!` : `${name} wins!`;

  return (
    <Modal open={open} onClose={onClose} title={title} backdrop={winner !== null && !midSeries && <Confetti />}>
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
      <p className="mt-1 text-center text-sm text-soft">{series ? "Rounds, first to two" : `Wins at ${info.name}, head to head`}</p>
      <p className="mt-4 text-center text-lg font-bold">{over.line}</p>
      {over.trophies?.map((t) => (
        <p key={t.id} className="mt-3 flex items-center gap-3 rounded-2xl bg-butter px-4 py-2 text-lid-ink">
          <TrophyCup trophy={t} className="w-10 shrink-0" />
          <span><b className="font-display">New trophy: {t.name}</b><br />{t.how}</span>
        </p>
      ))}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button className="key px-7" onClick={onRematch}>{midSeries ? "Next round" : "Rematch"}</button>
        <Link href="/#games" className="key key-plain">Another game</Link>
        <button className="px-3 font-bold underline decoration-2 underline-offset-4" onClick={onClose}>See the board</button>
      </div>
    </Modal>
  );
}
