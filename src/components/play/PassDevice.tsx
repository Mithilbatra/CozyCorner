"use client";

import { EyeOff } from "lucide-react";
import { Avatar } from "@/components/art/Avatar";
import { usePlayers } from "@/lib/room";
import { other, type Seat } from "@/games/types";

/** Stands between two secrets: nothing private renders until the right person taps through. */
export function PassDevice({ to, title, children, onReady }: { to: Seat; title?: string; children: React.ReactNode; onReady: () => void }) {
  const players = usePlayers();
  return (
    <div className="flex w-[min(calc(100vw-3rem),460px)] flex-col items-center gap-4 rounded-2xl bg-cream px-6 py-10 text-center text-lid-ink">
      <span className={`grid size-28 place-items-center rounded-full ${to ? "bg-p2" : "bg-p1"}`}><Avatar id={players[to].avatar} className="size-24" /></span>
      <h2 className="text-3xl">{title ?? `Pass the screen to ${players[to].name}`}</h2>
      <p className="max-w-[34ch] text-lg leading-snug">{children}</p>
      <p className="flex items-center gap-2 font-bold"><EyeOff size={20} aria-hidden /> {players[other(to)].name}, no peeking!</p>
      <button className="key mt-2 px-7 text-lg" onClick={onReady}>I’m {players[to].name}, let’s go</button>
    </div>
  );
}
