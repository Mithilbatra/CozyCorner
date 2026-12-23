"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { clearResults, toggleDark, toggleMuted, useRoom } from "@/lib/room";

export function SettingsDialog({ open, onClose, onPlayers }: { open: boolean; onClose: () => void; onPlayers: () => void }) {
  const room = useRoom();
  const [sure, setSure] = useState(false);
  const close = () => { setSure(false); onClose(); };
  return (
    <Modal open={open} onClose={close} title="Settings">
      <div className="divide-y-2 divide-line">
        <Toggle label="Sound effects" hint="Clacks, chimes and little fanfares" on={!room.muted} onChange={toggleMuted} />
        <Toggle label="Evening mode" hint="Lights low, lamps on" on={room.dark} onChange={toggleDark} />
        <div className="flex items-center justify-between gap-4 py-4">
          <span className="font-bold">Names and avatars</span>
          <button className="key key-plain" onClick={() => { close(); onPlayers(); }}>Change</button>
        </div>
        <div className="py-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-bold">Scores and history</span>
            <button className="key key-plain" onClick={() => setSure(true)} disabled={room.results.length === 0 || sure}>Clear</button>
          </div>
          {sure && (
            <div className="mt-3 rounded-2xl bg-pink p-4 text-lid-ink">
              <p className="font-bold">Erase all {room.results.length} saved {room.results.length === 1 ? "game" : "games"}? This can’t be undone.</p>
              <div className="mt-3 flex gap-3">
                <button className="key" onClick={() => { clearResults(); setSure(false); }}>Erase them</button>
                <button className="px-3 font-bold underline decoration-2 underline-offset-4" onClick={() => setSure(false)}>Keep them</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

const Toggle = ({ label, hint, on, onChange }: { label: string; hint: string; on: boolean; onChange: () => void }) => (
  <label className="flex cursor-pointer items-center justify-between gap-4 py-4">
    <span>
      <span className="block font-bold">{label}</span>
      <span className="text-[15px] text-soft">{hint}</span>
    </span>
    <input type="checkbox" role="switch" checked={on} onChange={onChange}
      className="relative h-8 w-14 shrink-0 cursor-pointer appearance-none rounded-full bg-line transition-colors before:absolute before:top-1 before:left-1 before:size-6 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-sage-deep checked:before:translate-x-6" />
  </label>
);
