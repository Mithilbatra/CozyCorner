/** Pip, the house die. Greets guests, cheers winners, naps on empty shelves. */
export function Pip({ mood = "happy", className }: { mood?: "happy" | "cheer" | "sleepy" | "lost"; className?: string }) {
  const ink = "#43302b";
  const arms = {
    happy: "M22 74q-14 6-15 18M98 70q14-6 15-22",
    cheer: "M22 68q-14-8-13-24M98 68q14-8 13-24",
    sleepy: "M22 82q-10 8-8 18M98 82q10 8 8 18",
    lost: "M22 74q-14 6-15 18M98 74q14 2 10-22",
  }[mood];
  return (
    <svg viewBox="0 0 120 134" className={className} role="img" aria-label="Pip, the game room’s friendly die" overflow="visible">
      <ellipse cx="60" cy="129" rx="34" ry="4" fill="#43302b" opacity=".14" />
      <g className={mood === "cheer" ? "hop" : "bob"}>
        <path d="M44 110v14h-7M76 110v14h7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={arms} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className={mood === "happy" ? "wave" : undefined} />
        <rect x="20" y="27" width="80" height="86" rx="24" fill="#dfb98f" />
        <rect x="20" y="22" width="80" height="84" rx="24" fill="#fff8ea" />
        <path d="M76 22a24 24 0 0 1 24 24v36a24 24 0 0 1-24 24c9-8 12-22 12-42S85 30 76 22z" fill="#f3e2c8" />
        {mood === "sleepy" ? (
          <path d="M38 58q5 5 10 0M72 58q5 5 10 0" fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
        ) : (
          <g className="blink" fill={ink}>
            <circle cx="43" cy="56" r="6.5" /> <circle cx="77" cy="56" r="6.5" />
            <circle cx="45.5" cy="53.5" r="2" fill="#fff" /> <circle cx="79.5" cy="53.5" r="2" fill="#fff" />
          </g>
        )}
        <ellipse cx="34" cy="69" rx="6" ry="4" fill="#f0938b" opacity=".6" />
        <ellipse cx="86" cy="69" rx="6" ry="4" fill="#f0938b" opacity=".6" />
        {mood === "cheer" ? (
          <path d="M50 67h20q-1 13-10 13T50 67z" fill="#b4505a" />
        ) : mood === "lost" ? (
          <ellipse cx="60" cy="73" rx="4" ry="5" fill={ink} />
        ) : (
          <path d="M52 68q8 8 16 0" fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
        )}
        <path d="M60 94l-13-7v14zM60 94l13-7v14z" fill="#b4505a" /> <circle cx="60" cy="94" r="4" fill="#8a3842" />
        {mood === "sleepy" && (
          <g fill="#8d7ab8" fontFamily="var(--font-display)" fontWeight="700" className="float">
            <text x="96" y="26" fontSize="18">z</text> <text x="108" y="12" fontSize="13">z</text>
          </g>
        )}
      </g>
    </svg>
  );
}
