"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { play } from "@/lib/sound";

const TUMBLE = 0.75;

/** Throws dice, lets them tumble, then hands the numbers to `land`. Boards should ignore taps while `rolling`. */
export function useDice(land: (roll: number[]) => void) {
  const [thrown, setThrown] = useState({ dice: [] as number[], throws: 0, rolling: false });

  useEffect(() => {
    if (!thrown.rolling) return;
    const timer = setTimeout(() => {
      setThrown({ ...thrown, rolling: false });
      land(thrown.dice);
    }, TUMBLE * 1000 + 50);
    return () => clearTimeout(timer);
  }); // `land` closes over this turn's state, so re-arm with whichever render is current.

  return {
    ...thrown,
    throwDice(count: number) {
      if (thrown.rolling) return;
      play("dice");
      setThrown({ dice: Array.from({ length: count }, () => 1 + Math.floor(Math.random() * 6)), throws: thrown.throws + 1, rolling: true });
    },
  };
}

const PIPS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
/** Where each face sits on the cube, and so which way to turn it to face front. */
const FACES = [[0, 0], [0, 90], [90, 0], [-90, 0], [0, -90], [0, 180]];

/** A real cube, so the number it lands on is the number that was rolled. Size it with --die. */
export function Die({ value, throws, dim, className = "" }: { value: number; throws: number; dim?: boolean; className?: string }) {
  const [x, y] = FACES[value - 1];
  return (
    <span role="img" aria-label={`Die showing ${value}`} className={`block size-(--die) shrink-0 transition-opacity [--die:4rem] [perspective:500px] ${dim ? "opacity-35" : ""} ${className}`}>
      <motion.span
        className="relative block size-full [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateX: throws * 360 - x, rotateY: throws * 360 - y, y: throws ? [0, -34, 0, -9, 0] : 0 }}
        transition={{ duration: TUMBLE, ease: [0.2, 0.7, 0.3, 1], y: { duration: TUMBLE, times: [0, 0.35, 0.7, 0.85, 1] } }}
      >
        {FACES.map(([fx, fy], face) => (
          <span key={face} className="absolute inset-0 grid grid-cols-3 grid-rows-3 rounded-[18%] border-2 border-[#d8c3a2] bg-cream p-[13%] shadow-[inset_0_-4px_0_#ecdcc0] [backface-visibility:hidden]"
            style={{ transform: `rotateX(${fx}deg) rotateY(${fy}deg) translateZ(calc(var(--die) / 2))` }}>
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className={`m-[9%] rounded-full ${PIPS[face].includes(i) ? (face === 0 ? "bg-berry" : "bg-lid-ink") : ""}`} />
            ))}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
