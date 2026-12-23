"use client";

import { Volume2, VolumeX } from "lucide-react";
import { toggleMuted, useRoom } from "@/lib/room";

export function SoundButton({ className }: { className?: string }) {
  const { muted } = useRoom();
  const Icon = muted ? VolumeX : Volume2;
  return (
    <button className={className} onClick={toggleMuted} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
      <Icon size={20} />
    </button>
  );
}
