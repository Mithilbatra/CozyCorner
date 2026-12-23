"use client";

import { useState } from "react";
import Link from "next/link";
import { HeroScene } from "@/components/art/HeroScene";
import { Pip } from "@/components/art/Pip";
import { champion } from "@/lib/scores";
import { useRoom } from "@/lib/room";
import { PlayersDialog } from "./PlayersDialog";
import { SurpriseButton } from "./SurpriseButton";

export function Hero() {
  const room = useRoom();
  const champ = champion(room);
  const [editing, setEditing] = useState(false);
  const fresh = room.results.length === 0;

  return (
    <section className="relative overflow-hidden bg-wall">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-44 border-t-[10px] border-cream bg-wainscot bg-[repeating-linear-gradient(90deg,transparent_0_76px,var(--color-wainscot-line)_76px_80px)] sm:h-52" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-5 bg-wood-deep" />
      <div className="relative mx-auto grid max-w-[1240px] items-end gap-x-6 px-4 pt-8 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="self-center pb-4 lg:pb-56">
          <div className="flex items-end gap-3">
            <Pip className="w-20 shrink-0" />
            <p className="mb-8 rounded-2xl rounded-bl-sm bg-card px-4 py-2.5 font-bold shadow-lift">
              {champ ? `Make way for ${champ.name}, our Family Champion!` : fresh ? "Welcome in! I’m Pip. Kettle’s on." : "Back for more? I saved your table."}
            </p>
          </div>
          <h1 className="mt-3 text-5xl sm:text-6xl">Who’s winning today?</h1>
          <p className="mt-3 max-w-[34ch] text-xl leading-snug">Pick a game, grab a seat, and let the fun begin.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="#games" className="key px-6 text-lg">Pick a game</Link>
            <SurpriseButton className="key key-plain px-5 text-lg" />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[680px] pb-3">
          <HeroScene className="block w-full" />
        </div>
      </div>
      <button onClick={() => setEditing(true)} className="key key-plain absolute right-1/2 bottom-7 z-10 translate-x-1/2 text-[15px] lg:right-[max(2rem,calc(50%-250px))] lg:translate-x-0">
        {fresh ? "Add your names" : "Change who’s playing"}
      </button>
      <PlayersDialog open={editing} onClose={() => setEditing(false)} />
    </section>
  );
}
