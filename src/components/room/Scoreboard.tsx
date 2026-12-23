"use client";

import { useState } from "react";
import { Crown } from "lucide-react";
import { Avatar } from "@/components/art/Avatar";
import { Pip } from "@/components/art/Pip";
import { findGame } from "@/games/registry";
import { champion, headToHead, standings } from "@/lib/scores";
import { memberOf, seated, useRoom } from "@/lib/room";

export function Scoreboard() {
  const room = useRoom();
  const players = seated(room);
  const { wins, draws, played, current, best } = headToHead(room);
  const champ = champion(room);
  const everyone = standings(room);
  const streakName = (s: typeof best) => (s ? `${memberOf(room, s.id)?.name} × ${s.count}` : "None yet");

  return (
    <div className="flex flex-col rounded-[2rem] border-2 border-line bg-card p-5 shadow-lift sm:p-8">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-6">
        {players.map((p, seat) => (
          <div key={p.id} className={`flex min-w-0 flex-col items-center gap-2 ${seat ? "order-3" : ""}`}>
            <span className={`relative grid size-24 place-items-center rounded-full sm:size-28 ${seat ? "bg-p2" : "bg-p1"}`}>
              <Avatar id={p.avatar} className="size-20 sm:size-24" />
              {champ?.id === p.id && <Crown className="absolute -top-4 size-9 -rotate-6 text-butter-deep" fill="#f4c55a" aria-hidden />}
            </span>
            <span className="font-display max-w-full truncate text-xl font-bold sm:text-2xl">{p.name}</span>
          </div>
        ))}
        <p className="font-display order-2 text-6xl leading-none font-bold whitespace-nowrap tabular-nums sm:text-8xl">
          {wins[0]}<span className="mx-1 text-soft sm:mx-3">–</span>{wins[1]}
        </p>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t-2 border-dashed border-line pt-5 text-center sm:grid-cols-4">
        {[["Draws", draws], ["Games played", played], ["Current streak", streakName(current)], ["Best streak", streakName(best)]].map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-[15px] text-soft">{label}</dt>
            <dd className="font-display truncate text-xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 rounded-2xl bg-butter px-5 py-4 text-lid-ink">
        <p className="font-display text-xl font-bold">
          {champ ? `Family Champion: ${champ.name}` : played ? "The Family Champion title is up for grabs" : "No champion yet. Somebody has to start."}
        </p>
        {everyone.length > 2 && (
          <ol className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-bold">
            {everyone.map(({ member, wins: w }) => (
              <li key={member.id} className="flex items-center gap-1.5"><Avatar id={member.avatar} className="size-6" /> {member.name} {w}</li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

const PAGE = 10;

/** Past games, printed like a café receipt. */
export function History() {
  const room = useRoom();
  const [shown, setShown] = useState(PAGE);
  const results = room.results.toReversed();

  return (
    <div className="drop-shadow-[0_10px_14px_rgb(90_55_35/0.22)]">
      <div className="receipt flex h-full flex-col bg-cream px-5 pt-8 pb-10 text-lid-ink sm:px-7">
        <h3 className="text-center text-2xl">Game history</h3>
        <p className="border-b-2 border-dashed border-lid-ink/25 pb-3 text-center text-[15px]">Thank you for playing at The Little Game Room</p>
        {results.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <Pip mood="sleepy" className="w-24" />
            <p className="max-w-[24ch] font-bold">Nothing on the bill yet. Pip is napping until someone plays.</p>
          </div>
        ) : (
          <ul className="divide-y divide-dashed divide-lid-ink/20">
            {results.slice(0, shown).map((r) => {
              const names = r.players.map((id) => memberOf(room, id)?.name);
              const winner = r.winner && memberOf(room, r.winner);
              return (
                <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 py-2.5">
                  <span className="font-display truncate text-lg font-bold">{findGame(r.game)?.name ?? r.game}</span>
                  <span className="flex min-w-0 items-center gap-1.5 font-bold">
                    {winner ? <><Avatar id={winner.avatar} className="size-6 shrink-0" /> <span className="max-w-28 truncate">{winner.name}</span></> : "Draw"}
                  </span>
                  <span className="truncate text-sm">{names.join(" vs ")}{r.reason && `. ${r.reason}`}</span>
                  <time className="text-right text-sm" dateTime={new Date(r.at).toISOString()}>
                    {new Date(r.at).toLocaleString(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
                  </time>
                </li>
              );
            })}
          </ul>
        )}
        {results.length > shown && (
          <button className="mt-3 min-h-11 font-bold underline decoration-2 underline-offset-4" onClick={() => setShown(shown + 20)}>Show older games</button>
        )}
      </div>
    </div>
  );
}
