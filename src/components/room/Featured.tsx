"use client";

import Link from "next/link";
import { Clock, Play } from "lucide-react";
import { GameArt } from "@/components/art/GameArt";
import { GAMES } from "@/games/registry";
import { useHydrated } from "@/lib/room";

/** Changes at midnight, local time, and works through the whole shelf. */
function todaysGame() {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  return GAMES[day % GAMES.length];
}

export function Featured() {
  const hydrated = useHydrated();
  const game = hydrated ? todaysGame() : GAMES[0];
  return (
    <section aria-labelledby="special" className={`grid items-center gap-5 rounded-[1.75rem] border-[12px] border-wood bg-[#3d4a43] p-5 text-[#f6efdf] shadow-lift transition-opacity duration-300 sm:grid-cols-[260px_minmax(0,1fr)_auto] sm:gap-8 sm:px-8 ${hydrated ? "" : "opacity-0"}`}>
      <div className="rounded-2xl" style={{ background: `var(--color-${game.hue})` }}>
        <GameArt slug={game.slug} className="block w-full" />
      </div>
      <div>
        <p className="font-display text-lg text-[#f7da8c]">Today’s special</p>
        <h2 id="special" className="mt-1 text-4xl sm:text-5xl">{game.name}</h2>
        <p className="mt-2 text-lg leading-snug">{game.blurb}</p>
        <p className="mt-2 flex items-center gap-1.5 font-bold text-[#cfdccb]"><Clock size={17} aria-hidden /> {game.minutes}, best served with tea</p>
      </div>
      <Link href={`/play/${game.slug}`} className="key justify-self-start px-6 text-lg"><Play size={18} fill="currentColor" aria-hidden /> Play it now</Link>
    </section>
  );
}
