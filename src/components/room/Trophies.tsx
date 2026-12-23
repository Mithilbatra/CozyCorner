"use client";

import { TrophyCup } from "@/components/art/TrophyCup";
import { useRoom } from "@/lib/room";
import { earnedTrophies, TROPHIES } from "@/lib/trophies";

export function Trophies() {
  const earned = earnedTrophies(useRoom());
  return (
    <section aria-labelledby="trophies" className="rounded-[2rem] border-2 border-line bg-card p-5 shadow-lift sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 id="trophies" className="text-2xl">Trophy shelf</h3>
        <p className="font-bold text-soft">{earned.length} of {TROPHIES.length} won</p>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {TROPHIES.map((trophy) => {
          const locked = !earned.includes(trophy);
          return (
            <li key={trophy.id} className="group flex flex-col items-center text-center">
              <TrophyCup trophy={trophy} locked={locked} className="w-20 transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-3" />
              <span aria-hidden className="h-2 w-24 rounded-full bg-wood" />
              <b className={`font-display mt-2 leading-tight ${locked ? "text-soft" : ""}`}>{trophy.name}</b>
              <span className="text-sm text-soft">{trophy.how}{locked && <span className="sr-only">, not won yet</span>}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
