import type { Metadata } from "next";
import Link from "next/link";
import { GameArt } from "@/components/art/GameArt";
import { Rules } from "@/components/play/GameTable";
import { GAMES } from "@/games/registry";

export const metadata: Metadata = { title: "How to play" };

export default function HowToPlay() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
      <h1 className="text-4xl sm:text-5xl">How to play</h1>
      <p className="mt-3 max-w-[60ch] text-lg">One screen, two players, taking turns. Pick who goes first (or toss the coin), then tap to play. Here are the house rules.</p>
      <div className="mt-8 space-y-6">
        {GAMES.map((game) => (
          <section key={game.slug} id={game.slug} className="grid gap-5 rounded-[2rem] border-2 border-line bg-card p-5 sm:grid-cols-[200px_minmax(0,1fr)] sm:p-7">
            <div>
              <div className="rounded-2xl" style={{ background: `var(--color-${game.hue})` }}><GameArt slug={game.slug} className="w-full max-w-72" /></div>
              <Link href={`/play/${game.slug}`} className="key mt-4">Play {game.name}</Link>
            </div>
            <div>
              <h2 className="text-3xl">{game.name}</h2>
              <p className="mt-1 mb-4 text-lg font-bold">{game.goal}</p>
              <Rules rules={game.rules} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
