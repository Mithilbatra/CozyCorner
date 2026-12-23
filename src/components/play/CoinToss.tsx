"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Avatar } from "@/components/art/Avatar";
import { play } from "@/lib/sound";
import { usePlayers } from "@/lib/room";
import type { Seat } from "@/games/types";

/** Each player is a side of the coin. */
export function CoinToss({ onLand }: { onLand: (seat: Seat) => void }) {
  const players = usePlayers();
  const [turns, setTurns] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const toss = () => {
    if (spinning) return;
    const seat: Seat = Math.random() < 0.5 ? 0 : 1;
    // Half turns: an even total lands on player 1, an odd one on player 2.
    const next = turns + 6 + ((turns + seat) % 2);
    setTurns(next);
    setSpinning(true);
    play("toss");
  };

  return (
    <button type="button" onClick={toss} disabled={spinning} className="group flex flex-col items-center gap-3 rounded-2xl p-2 [perspective:600px]">
      <motion.span
        className="relative block size-24 [transform-style:preserve-3d] group-hover:brightness-105"
        initial={false}
        animate={{ rotateY: turns * 180, y: spinning ? [0, -70, 0] : 0 }}
        transition={{ duration: 1.15, ease: [0.3, 0.1, 0.3, 1] }}
        onAnimationComplete={() => {
          if (!spinning) return;
          setSpinning(false);
          onLand((turns % 2) as Seat);
        }}
      >
        {players.map((p, seat) => (
          <span
            key={p.id}
            className="absolute inset-0 rounded-full border-[6px] border-[#c4933a] bg-[#f7da8c] p-2 shadow-[inset_0_0_0_3px_#fbeec4] [backface-visibility:hidden]"
            style={{ transform: `rotateY(${seat * 180}deg)` }}
          >
            <Avatar id={p.avatar} />
          </span>
        ))}
      </motion.span>
      <span className="font-display font-bold underline decoration-2 underline-offset-4">Toss the coin</span>
    </button>
  );
}
