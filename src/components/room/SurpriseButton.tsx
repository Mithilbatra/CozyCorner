"use client";

import { useRouter } from "next/navigation";
import { Dices } from "lucide-react";
import { GAMES } from "@/games/registry";
import { pick } from "@/lib/messages";

export function SurpriseButton({ className = "key" }: { className?: string }) {
  const router = useRouter();
  return (
    <button className={className} onClick={() => router.push(`/play/${pick(GAMES).slug}`)}>
      <Dices size={20} aria-hidden /> Surprise us!
    </button>
  );
}
