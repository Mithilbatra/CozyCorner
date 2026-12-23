"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";
import { Pip } from "@/components/art/Pip";
import { SoundButton } from "@/components/ui/SoundButton";
import { PlayersDialog } from "./PlayersDialog";
import { SettingsDialog } from "./SettingsDialog";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/games", label: "All Games" },
  { href: "/how-to-play", label: "How to Play" },
];
const iconButton = "grid size-11 place-items-center rounded-full hover:bg-ink/10";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<"settings" | "players" | null>(null);
  return (
    <header className="sticky top-0 z-30 border-b-2 border-line bg-paper">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-2 px-3 sm:gap-x-6 sm:px-6">
        <Link href="/" className="font-display flex h-16 items-center gap-1.5 text-[17px] font-bold whitespace-nowrap sm:gap-2 sm:text-2xl">
          <Pip className="w-8 sm:w-9" /> The Little Game Room
        </Link>
        <nav aria-label="Main" className="order-last flex w-full gap-1 pb-2 md:order-none md:ml-auto md:w-auto md:pb-0">
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className="font-display flex h-11 items-center rounded-xl px-3 font-bold hover:bg-ink/10 aria-[current=page]:bg-butter aria-[current=page]:text-lid-ink sm:px-4">
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex md:ml-0">
          <SoundButton className={iconButton} />
          <button className={iconButton} onClick={() => setOpen("settings")} aria-label="Settings"><Settings size={21} /></button>
        </div>
      </div>
      <SettingsDialog open={open === "settings"} onClose={() => setOpen(null)} onPlayers={() => setOpen("players")} />
      <PlayersDialog open={open === "players"} onClose={() => setOpen(null)} />
    </header>
  );
}
