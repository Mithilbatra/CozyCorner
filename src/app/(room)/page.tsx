import { GameShelf } from "@/components/room/GameShelf";
import { Hero } from "@/components/room/Hero";
import { History, Scoreboard } from "@/components/room/Scoreboard";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-[1240px] space-y-20 px-4 pt-14 sm:px-6">
        <section id="games">
          <h2 className="mb-6 text-3xl sm:text-4xl">Take one off the shelf</h2>
          <GameShelf />
        </section>
        <section id="scores">
          <h2 className="mb-6 text-3xl sm:text-4xl">The family scoreboard</h2>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Scoreboard />
            <History />
          </div>
        </section>
      </div>
    </>
  );
}
