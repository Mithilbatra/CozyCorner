import type { SVGProps } from "react";
import type { Person } from "./people";

const SKIN = [["#fbdcc4", "#f0b99a"], ["#f3c9a5", "#dea57c"], ["#dda678", "#c08655"], ["#b97d50", "#99623a"], ["#8a5a3c", "#6d432a"]];
const HAIR = { black: "#3a2e33", brown: "#8a5a3a", blonde: "#efc866", red: "#d2693f", grey: "#c3bcc4" };
const SHIRT = { coral: "#e58b7f", blue: "#7fafd6", sage: "#9dc087", butter: "#f0c75e", lavender: "#b7a5e0" };
const INK = "#43302b";

/** What sits behind the head, and what sits on top of it. */
const BACK: Record<Person["style"], string> = {
  short: "", spiky: "", bald: "",
  long: "M22 46C20 22 34 12 50 12s30 10 28 34c0 14 2 26 6 34H16c4-8 6-20 6-34z",
  curly: "M50 10c8-4 17 0 19 7 8 0 13 8 10 15 6 5 6 14 0 18 1 8-6 13-12 12H33c-6 1-13-4-12-12-6-4-6-13 0-18-3-7 2-15 10-15 2-7 11-11 19-7z",
  bun: "M50 2a11 11 0 1 1-.1 0z",
};
const FRONT: Record<Person["style"], string> = {
  short: "M25 46c-3-22 10-31 25-31s28 9 25 31c-2-8-5-12-9-15-9 4-24 4-31-1-5 4-8 8-10 16z",
  long: "M25 48c-3-24 10-33 25-33s28 9 25 33c-3-10-10-17-23-20-4 6-18 9-27 20z",
  curly: "M26 40c-3-6 0-12 5-13 0-7 8-11 13-8 4-5 12-4 14 1 6-1 11 3 11 8 5 2 7 7 5 12-6-6-13-9-24-9s-19 3-24 9z",
  bun: "M25 45c-2-21 11-29 25-29s27 8 25 29c-4-11-13-17-25-17s-21 6-25 17z",
  spiky: "M25 45c-2-6-2-10-1-14l-5-8 10 1-1-10 9 6 4-11 8 9 8-10 3 11 10-6-1 10 10-1-5 9c1 4 1 8-1 14-4-9-9-13-12-15l-6 4-6-5-6 5-6-4c-5 3-9 7-12 15z",
  bald: "",
};

/** One neighbour, drawn from what they look like, so a clue is always really in the picture. */
export function Portrait({ person, ...svg }: { person: Person } & SVGProps<SVGSVGElement>) {
  const { style, has } = person;
  const [skin, shade] = SKIN[person.skin];
  const hair = HAIR[person.hair];
  const wears = (thing: Person["has"][number]) => has.includes(thing);
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...svg}>
      {BACK[style] && <path d={BACK[style]} fill={hair} />}
      <path d="M12 102c0-18 16-25 38-25s38 7 38 25z" fill={SHIRT[person.shirt]} /> <path d="M41 66h18v12c0 7-18 7-18 0z" fill={shade} />
      <circle cx="24.5" cy="50" r="5.5" fill={skin} /> <circle cx="75.5" cy="50" r="5.5" fill={skin} />
      <path d="M25 44c0-17 11-26 25-26s25 9 25 26c0 19-11 30-25 30S25 63 25 44z" fill={skin} />
      {wears("beard") && <path d="M25 48c0 20 11 31 25 31s25-11 25-31c-2 7-6 9-10 9-5-3-25-3-30 0-4 0-8-2-10-9z" fill={hair} />}
      <circle cx="40" cy="47" r="3.2" fill={INK} /> <circle cx="60" cy="47" r="3.2" fill={INK} /> <circle cx="41" cy="46" r="1" fill="#fff" /> <circle cx="61" cy="46" r="1" fill="#fff" />
      <path d="M48.5 53q1.5 2 3 0" fill="none" stroke={shade} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="33.5" cy="55" rx="4" ry="2.6" fill="#ec8f86" opacity=".5" /> <ellipse cx="66.5" cy="55" rx="4" ry="2.6" fill="#ec8f86" opacity=".5" />
      <path d="M43 62q7 6 14 0" fill="none" stroke={wears("beard") ? "#fff6ea" : INK} strokeWidth="2.6" strokeLinecap="round" />
      {wears("moustache") && <path d="M50 57c-4-3-11-2-14 4 5 1 11 0 14-2 3 2 9 3 14 2-3-6-10-7-14-4z" fill={hair} stroke={shade} strokeWidth=".6" />}
      {wears("freckles") && <g fill="#b9683f">{[[31, 52], [35, 51], [33, 58], [37, 56], [69, 52], [65, 51], [67, 58], [63, 56]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.15" />)}</g>}
      {FRONT[style] && <path d={FRONT[style]} fill={hair} />}
      {style === "bald" && <path d="M36 26q6-5 13-4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".45" />}
      {wears("glasses") && <g fill="#fff" fillOpacity=".35" stroke="#6b3a52" strokeWidth="2.6"><circle cx="39.5" cy="47" r="8" /><circle cx="60.5" cy="47" r="8" /><path d="M47.5 46q2.5-2 5 0M31.5 46l-6-2M68.5 46l6-2" fill="none" /></g>}
      {wears("earrings") && <g fill="#ffd76a" stroke="#b98427" strokeWidth="1.2"><circle cx="24" cy="59" r="3.4" /><circle cx="76" cy="59" r="3.4" /></g>}
      {wears("scarf") && <g fill="#b9574f"><path d="M29 73c10 7 32 7 42 0 4 4 4 9 1 12-12 7-32 7-44 0-3-3-3-8 1-12z" /><path d="M60 84l12-3 3 19H62z" /><path d="M33 80q17 7 34 0" fill="none" stroke="#f7bdb2" strokeWidth="2.2" strokeLinecap="round" /></g>}
      {wears("hat") && <g><path d="M23 33c-1-20 12-29 27-29s28 9 27 29z" fill="#5f92bd" /><rect x="20" y="28" width="60" height="10" rx="5" fill="#3f7099" /><circle cx="50" cy="6" r="5.5" fill="#bfdcf0" /></g>}
    </svg>
  );
}
