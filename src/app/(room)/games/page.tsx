import type { Metadata } from "next";
import { GameShelf } from "@/components/room/GameShelf";
import { SurpriseButton } from "@/components/room/SurpriseButton";

export const metadata: Metadata = { title: "All games" };

export default function AllGames() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl sm:text-5xl">All games</h1>
        <SurpriseButton />
      </div>
      <GameShelf />
    </div>
  );
}
