import type { ReactNode } from "react";
import { ChessPiece } from "@/games/chess/ChessPiece";
import { Token } from "./Token";

/** Box covers, one per game slug. Parts marked `lift` perk up when the box is hovered. */
const COVERS: Record<string, ReactNode> = {
  chess: (
    <>
      <path d="M0 118h240v42H0z" fill="#fff6e2" />
      <path d="M0 118h40v21H0zM80 118h40v21H80zM160 118h40v21h-40zM40 139h40v21H40zM120 139h40v21h-40zM200 139h40v21h-40z" fill="#6f9160" />
      <circle cx="120" cy="66" r="52" fill="#fff6e2" opacity=".55" />
      <ChessPiece type="p" color="b" x={8} y={66} width={64} height={64} />
      <ChessPiece type="p" color="w" x={172} y={70} width={64} height={64} />
      <g className="lift"><ChessPiece type="n" color="w" x={36} y={18} width={112} height={112} /></g>
      <ChessPiece type="k" color="b" x={104} y={24} width={108} height={108} />
    </>
  ),
  "connect-4": (
    <>
      <path d="M0 132h240v28H0z" fill="#c4933a" opacity=".45" />
      <g className="lift"><Token seat={0} x={123} y={-4} width={34} height={34} /></g>
      <path d="M36 140l-10 14M204 140l10 14" stroke="#3f7099" strokeWidth="9" strokeLinecap="round" />
      <rect x="28" y="34" width="184" height="112" rx="14" fill="#5f92bd" />
      <rect x="28" y="34" width="184" height="106" rx="14" fill="#7fafd6" />
      {Array.from({ length: 15 }, (_, i) => {
        const [x, y] = [37 + (i % 5) * 35, 38 + Math.floor(i / 5) * 34];
        const seat = ["", "", "", "", "", "", "0", "1", "0", "", "0", "1", "0", "1", "1"][i];
        return seat === "" ? (
          <circle key={i} cx={x + 14} cy={y + 15} r="14" fill="#4f82ab" />
        ) : (
          <g key={i}>
            <circle cx={x + 14} cy={y + 15} r="14" fill={seat === "0" ? "#e58b7f" : "#f7da8c"} />
            <circle cx={x + 14} cy={y + 15} r="8.5" fill="none" stroke={seat === "0" ? "#b9574f" : "#c4933a"} strokeWidth="2" opacity=".7" />
          </g>
        );
      })}
    </>
  ),
};

export const GameArt = ({ slug, className }: { slug: string; className?: string }) => (
  <svg viewBox="0 0 240 160" className={`rounded-2xl ${className ?? ""}`} aria-hidden>
    {COVERS[slug]}
  </svg>
);
