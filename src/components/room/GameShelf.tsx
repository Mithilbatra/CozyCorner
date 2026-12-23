import Link from "next/link";
import { Clock, Play, Users } from "lucide-react";
import { GameArt } from "@/components/art/GameArt";
import { Pip } from "@/components/art/Pip";
import { GAMES, type GameInfo } from "@/games/registry";

export function GameShelf() {
  return (
    <ul className="shelves grid grid-cols-2 gap-x-3 rounded-[1.75rem] border-[10px] border-wood px-3 shadow-lift sm:grid-cols-[repeat(auto-fill,minmax(230px,1fr))] sm:gap-x-5 sm:border-[14px] sm:px-6">
      {GAMES.map((game) => <GameBox key={game.slug} game={game} />)}
      <li aria-hidden className="col-span-2 hidden items-end justify-around self-end sm:flex">
        <svg viewBox="0 0 150 170" className="w-36">
          <g className="sway">
            <path d="M75 104C48 98 30 74 34 46c28 4 43 28 41 58zM75 104c27-6 45-30 41-58-28 4-43 28-41 58z" fill="#8fb27e" />
            <path d="M75 108C62 78 64 44 78 20c16 28 14 62-3 88z" fill="#7da06c" />
            <path d="M75 108c-20-10-42-8-54 4 18 14 40 12 54-4zM75 108c20-10 42-8 54 4-18 14-40 12-54-4z" fill="#a5c594" />
          </g>
          <path d="M46 112h58l-8 58H54z" fill="#d9825f" /> <path d="M84 112h20l-8 58H82z" fill="#c26d4b" /> <rect x="40" y="104" width="70" height="14" rx="4" fill="#e6977a" />
        </svg>
        <Pip mood="sleepy" className="w-28 text-lid-ink" />
      </li>
    </ul>
  );
}

function GameBox({ game }: { game: GameInfo }) {
  return (
    <li className="group relative min-w-0">
      <article
        className="flex h-full flex-col rounded-t-2xl rounded-b-lg p-2.5 text-lid-ink shadow-[inset_0_-8px_0_var(--edge),0_-1px_14px_rgb(60_30_10/0.25)] transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:-rotate-1 sm:p-3.5"
        style={{ background: `var(--color-${game.hue})`, "--edge": `var(--color-${game.hue}-deep)` } as React.CSSProperties}
      >
        <GameArt slug={game.slug} className="w-full bg-cream/45" />
        <h3 className="mt-3 text-xl sm:text-2xl">{game.name}</h3>
        <p className="mt-1 text-sm leading-snug sm:text-base">{game.blurb}</p>
        <div className="mt-auto pb-2.5">
          <p className="flex flex-wrap gap-x-3 text-[13px] font-bold sm:text-sm">
            <span className="inline-flex items-center gap-1"><Users size={15} aria-hidden /> 2 players</span>
            <span className="inline-flex items-center gap-1"><Clock size={15} aria-hidden /> {game.minutes}</span>
          </p>
          <Link href={`/play/${game.slug}`} className="key mt-2 w-full px-2 after:absolute after:inset-0">
            <Play size={17} fill="currentColor" aria-hidden /> Play now <span className="sr-only">: {game.name}</span>
          </Link>
        </div>
      </article>
    </li>
  );
}
