import { Featured } from "@/components/room/Featured";
import { GameShelf } from "@/components/room/GameShelf";
import { Hero } from "@/components/room/Hero";
import { History, Scoreboard } from "@/components/room/Scoreboard";
import { Trophies } from "@/components/room/Trophies";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-[1240px] space-y-20 px-4 pt-14 sm:px-6">
        <Featured />
        <section id="games">
          <h2 className="mb-5 text-3xl sm:text-4xl">Take one off the shelf</h2>
          <GameShelf />
        </section>
        <section id="scores">
          <h2 className="mb-6 text-3xl sm:text-4xl">The family scoreboard</h2>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="space-y-8">
              <Scoreboard />
              <Trophies />
            </div>
            <History />
          </div>
        </section>
      </div>
    </>
  );
}
