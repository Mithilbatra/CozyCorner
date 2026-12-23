"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const COLOURS = ["#e58b7f", "#7fafd6", "#f7da8c", "#b9cfa9", "#d1c5ea", "#f0c2be"];
const between = (min: number, max: number) => min + Math.random() * (max - min);

export function Confetti() {
  const still = useReducedMotion();
  const [bits] = useState(() =>
    Array.from({ length: 70 }, (_, i) => ({
      left: between(0, 100),
      size: between(8, 15),
      colour: COLOURS[i % COLOURS.length],
      round: i % 3 === 0,
      sway: between(-90, 90),
      spin: between(-540, 540),
      delay: between(0, 0.9),
      time: between(2.6, 4.6),
    })),
  );
  if (still) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute -top-5"
          style={{ left: `${b.left}%`, width: b.size, height: b.round ? b.size : b.size * 0.5, background: b.colour, borderRadius: b.round ? 99 : 3 }}
          animate={{ y: "105vh", x: [0, b.sway, 0], rotate: b.spin, opacity: [1, 1, 0] }}
          transition={{ duration: b.time, delay: b.delay, ease: [0.3, 0.2, 0.7, 1] }}
        />
      ))}
    </div>
  );
}
