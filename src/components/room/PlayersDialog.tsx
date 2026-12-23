"use client";

import { UserPlus } from "lucide-react";
import { Avatar } from "@/components/art/Avatar";
import { Modal } from "@/components/ui/Modal";
import { addMember, AVATARS, editMember, seatMember, useRoom, seated } from "@/lib/room";
import type { Seat } from "@/games/types";

/** Who's sitting where. Scores follow the person, so a third player can swap in without borrowing anyone's wins. */
export function PlayersDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const room = useRoom();
  return (
    <Modal open={open} onClose={onClose} title="Who’s at the table?" wide>
      <div className="grid gap-8 sm:grid-cols-2">
        {seated(room).map((player, i) => {
          const seat = i as Seat;
          return (
            <section key={seat} aria-label={`Seat ${seat + 1}`}>
              <div className="flex items-center gap-3">
                <span className={`grid size-20 shrink-0 place-items-center rounded-3xl ${seat ? "bg-p2" : "bg-p1"}`}>
                  <Avatar id={player.avatar} className="size-16" />
                </span>
                <label className="min-w-0 flex-1 text-sm text-soft">
                  Player {seat + 1}
                  <input
                    id={`player-${seat}`}
                    value={player.name}
                    maxLength={16}
                    autoComplete="off"
                    onChange={(e) => editMember(player.id, { name: e.target.value })}
                    onBlur={() => editMember(player.id, { name: player.name.trim() || `Player ${seat + 1}` })}
                    onFocus={(e) => e.target.select()}
                    className="font-display mt-0.5 w-full rounded-xl border-2 border-line bg-paper px-3 pt-2 pb-1.5 text-lg font-bold text-ink"
                  />
                </label>
              </div>
              <div role="group" aria-label="Avatar" className="mt-3 grid grid-cols-6 gap-1">
                {AVATARS.map((id) => (
                  <button key={id} aria-label={id} aria-pressed={player.avatar === id} onClick={() => editMember(player.id, { avatar: id })}
                    className="aspect-square rounded-xl p-1 transition-transform hover:scale-110 aria-pressed:bg-butter">
                    <Avatar id={id} />
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {room.members.length > 2 && room.members.filter((m) => m.id !== player.id).map((m) => (
                  <button key={m.id} onClick={() => seatMember(seat, m.id)} className="flex min-h-11 max-w-full items-center gap-1.5 rounded-xl border-2 border-line px-2.5 font-bold hover:bg-paper">
                    <Avatar id={m.avatar} className="size-6 shrink-0" /> <span className="truncate">Seat {m.name}</span>
                  </button>
                ))}
                <button onClick={() => addMember(seat)} className="flex min-h-11 items-center gap-1.5 rounded-xl border-2 border-dashed border-line px-2.5 font-bold hover:bg-paper">
                  <UserPlus size={18} /> Someone new
                </button>
              </div>
            </section>
          );
        })}
      </div>
      <button className="key mt-8" onClick={onClose}>All set</button>
    </Modal>
  );
}
