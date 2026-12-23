import type { Room } from "./room";
import { streaks } from "./scores";
import { GAMES, type Hue } from "@/games/registry";

export interface Trophy {
  id: string;
  name: string;
  how: string;
  hue: Hue;
  earned: (room: Room) => boolean;
}

const played = (room: Room) => new Set(room.results.map((r) => r.game)).size;
const longest = (room: Room) => streaks(room.results).best?.count ?? 0;
const won = (game: string) => (room: Room) => room.results.some((r) => r.game === game && r.winner !== null);

/** Shared by the whole household, and worked out from the game history. */
export const TROPHIES: Trophy[] = [
  { id: "first", name: "First night in", how: "Finish a game", hue: "butter", earned: (r) => r.results.length >= 1 },
  { id: "regulars", name: "The regulars", how: "Finish 10 games", hue: "sage", earned: (r) => r.results.length >= 10 },
  { id: "furniture", name: "Part of the furniture", how: "Finish 50 games", hue: "lavender", earned: (r) => r.results.length >= 50 },
  { id: "taster", name: "Taste tester", how: "Try 5 different games", hue: "pink", earned: (r) => played(r) >= 5 },
  { id: "shelf", name: "Cleared the shelf", how: "Try 10 different games", hue: "blue", earned: (r) => played(r) >= 10 },
  { id: "cupboard", name: "Emptied the cupboard", how: "Try every single game", hue: "sage", earned: (r) => played(r) >= GAMES.length },
  { id: "roll", name: "On a roll", how: "Win 3 in a row", hue: "butter", earned: (r) => longest(r) >= 3 },
  { id: "unstoppable", name: "Somebody stop them", how: "Win 5 in a row", hue: "pink", earned: (r) => longest(r) >= 5 },
  { id: "chess", name: "Kitchen grandmaster", how: "Win at Chess", hue: "sage", earned: won("chess") },
  { id: "admiral", name: "Bathtub admiral", how: "Win at Battleship", hue: "blue", earned: won("battleship") },
  { id: "sleuth", name: "Biscuit-tin sleuth", how: "Win at Mastermind", hue: "lavender", earned: won("mastermind") },
  { id: "socks", name: "Lucky socks", how: "Win at Backgammon", hue: "pink", earned: won("backgammon") },
  { id: "words", name: "Walking dictionary", how: "Win at Word Duel", hue: "butter", earned: won("word-duel") },
  { id: "quiz", name: "Sofa professor", how: "Win at Trivia Duel", hue: "blue", earned: won("trivia-duel") },
  { id: "peace", name: "Peace treaty", how: "Finish on a draw", hue: "sage", earned: (r) => r.results.some((g) => g.winner === null) },
  {
    id: "owls", name: "Night owls", how: "Finish a game after 10 pm", hue: "lavender",
    earned: (r) => r.results.some((g) => { const hour = new Date(g.at).getHours(); return hour >= 22 || hour < 4; }),
  },
];

export const earnedTrophies = (room: Room) => TROPHIES.filter((t) => t.earned(room));
