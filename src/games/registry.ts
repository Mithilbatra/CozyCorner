import { TOPICS } from "./hangman/words";
import type { Options } from "./types";

export const CATEGORIES = ["Strategy", "Family Games", "Quick Games", "Classic Games", "Brain Teasers"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Hue = "sage" | "butter" | "pink" | "lavender" | "blue";

export interface GameInfo {
  slug: string;
  name: string;
  /** The joke on the box. */
  blurb: string;
  /** One line shown above the board. */
  goal: string;
  minutes: string;
  hue: Hue;
  categories: Category[];
  rules: string[];
  /** Asked before the first turn. Defaults to "Who goes first?" */
  starter?: string;
  /** Set when chance picks who starts instead; this line says so. */
  luckyStart?: string;
  options?: GameOption[];
}

export interface GameOption {
  key: string;
  label: string;
  initial: Options[string];
  /** Left out for a list of row sizes, which gets steppers instead. */
  choices?: { value: string | number; label: string }[];
}

/** Named here so the shelf doesn’t have to load the whole question bank. */
export const TRIVIA_TOPICS = ["General knowledge", "Geography", "Science", "Sports", "Movies", "History", "Technology"];

/** Every game on the shelf. To add one: an entry here, its board in boards.ts and its cover in GameArt. */
export const GAMES: GameInfo[] = [
  {
    slug: "chess",
    name: "Chess",
    blurb: "Tiny horses, huge drama. Bring snacks and a poker face.",
    goal: "Trap the other king so it has nowhere left to run.",
    minutes: "20–60 min",
    hue: "sage",
    categories: ["Strategy", "Classic Games"],
    starter: "Who plays white, and goes first?",
    rules: [
      "White moves first, then you take turns. Tap a piece to see where it can go.",
      "Rooks go straight, bishops go diagonally, queens do both. Kings take one step at a time.",
      "Knights jump in an L: two squares one way, one square to the side. Nothing blocks them.",
      "Pawns step forward (two from their first square) and capture diagonally. One that reaches the far side becomes any piece you like.",
      "Castling: move your king two squares toward a rook, if neither has moved, the path is clear and the king isn’t in, passing through or landing in check.",
      "En passant: if a pawn hops two squares and lands beside yours, you may take it as if it had moved one. Only right away.",
      "Checkmate wins. It’s a draw on stalemate, not enough pieces, the same position three times, or fifty moves each with no capture or pawn move.",
    ],
  },
  {
    slug: "connect-4",
    name: "Connect 4",
    blurb: "Gravity does half the work. Blaming gravity does the rest.",
    goal: "Be first to line up four of your discs.",
    minutes: "5 min",
    hue: "butter",
    categories: ["Quick Games", "Classic Games", "Strategy"],
    rules: [
      "Take turns dropping one disc into any column that isn’t full.",
      "Discs fall to the lowest empty space.",
      "Four in a row wins: across, up and down, or on a diagonal.",
      "If the board fills up first, it’s a draw.",
    ],
  },
  {
    slug: "tic-tac-toe",
    name: "Tic-Tac-Toe",
    blurb: "Over in a minute. Argued about for a week.",
    goal: "Get three of your marks in a row.",
    minutes: "1 min",
    hue: "pink",
    categories: ["Quick Games", "Classic Games"],
    rules: [
      "Player 1 draws X, Player 2 draws O. Take turns marking an empty square.",
      "Three in a row wins: across, down or diagonal.",
      "Nine marks and no line is a draw.",
      "In a best of three, the first to win two rounds takes the match. Drawn rounds are replayed, and only the match goes on the scoreboard.",
    ],
    options: [
      { key: "match", label: "How long?", initial: "single", choices: [{ value: "single", label: "Single games" }, { value: "best3", label: "Best of three" }] },
    ],
  },
  {
    slug: "checkers",
    name: "Checkers",
    blurb: "Hop, hop, hop. Then act like you planned it.",
    goal: "Capture every piece, or leave them with no moves.",
    minutes: "15–30 min",
    hue: "lavender",
    categories: ["Strategy", "Classic Games"],
    rules: [
      "Pieces move one step diagonally forward, on the dark squares.",
      "Jump over a neighbouring rival into the empty square behind it to capture it.",
      "If you can capture, you must. When there’s a choice of captures, pick whichever you like.",
      "If the same piece can jump again, it keeps going until it can’t.",
      "Reach the far row and your piece is crowned. Kings move and capture both ways. Being crowned ends the turn.",
      "You win when your rival has no pieces or no moves. Forty turns each with no capture or forward step is a draw.",
    ],
  },
  {
    slug: "reversi",
    name: "Reversi",
    blurb: "You were winning. Then you blinked.",
    goal: "Finish with more discs showing your side.",
    minutes: "15–25 min",
    hue: "sage",
    categories: ["Strategy", "Classic Games", "Brain Teasers"],
    rules: [
      "Place a disc so that it traps a line of your rival’s discs between it and another of yours.",
      "Every trapped disc flips to your side, in all directions at once.",
      "Dots show where you can go. You have to flip at least one disc.",
      "If you can’t move, your turn is passed for you. When neither of you can move, the game ends.",
      "Most discs wins. Corners can never be flipped, so guard them.",
    ],
  },
  {
    slug: "dots-and-boxes",
    name: "Dots & Boxes",
    blurb: "Politely draw lines until someone gets greedy.",
    goal: "Close the most boxes.",
    minutes: "5–15 min",
    hue: "blue",
    categories: ["Quick Games", "Classic Games", "Strategy"],
    rules: [
      "Take turns drawing one line between two neighbouring dots.",
      "Draw the fourth side of a box and it’s yours, and you must go again.",
      "When every box is closed, whoever has the most wins.",
      "Tip: try not to be the one who draws the third side.",
    ],
    options: [
      { key: "size", label: "How big?", initial: 4, choices: [3, 4, 5, 6].map((n) => ({ value: n, label: `${n} × ${n}` })) },
    ],
  },
  {
    slug: "battleship",
    name: "Battleship",
    blurb: "Hide your boats. Keep a straight face.",
    goal: "Find and sink all five hidden ships.",
    minutes: "15–25 min",
    hue: "blue",
    categories: ["Classic Games", "Strategy"],
    starter: "Who fires first?",
    rules: [
      "One at a time, hide your five ships while the other person looks away. Ships can touch but not overlap.",
      "Then take turns firing one shot at your rival’s waters.",
      "A burst is a hit, a ring is a miss. A ship sinks once every part of it is hit, and then it’s revealed.",
      "During the battle the screen never shows ships that are still hidden. Use “Show my ships” to check your own, when nobody’s looking.",
      "Sink the whole fleet to win.",
    ],
  },
  {
    slug: "nim",
    name: "Nim",
    blurb: "It’s just sticks. It is never just sticks.",
    goal: "Make the other player take the turn they don’t want.",
    minutes: "3 min",
    hue: "butter",
    categories: ["Quick Games", "Brain Teasers", "Strategy"],
    rules: [
      "On your turn, pick a row and take as many sticks from it as you like, but at least one.",
      "You can only take from one row per turn.",
      "Decide before you start: whoever takes the last stick loses, or whoever takes it wins.",
      "There’s a perfect strategy. We won’t tell you which of you found it.",
    ],
    options: [
      { key: "rows", label: "Sticks in each row", initial: [1, 3, 5, 7] },
      { key: "last", label: "Taking the last stick", initial: "loses", choices: [{ value: "loses", label: "Loses the game" }, { value: "wins", label: "Wins the game" }] },
    ],
  },
  {
    slug: "memory-match",
    name: "Memory Match",
    blurb: "Where did you see that penguin? Exactly.",
    goal: "Find more matching pairs than the other player.",
    minutes: "5–10 min",
    hue: "lavender",
    categories: ["Quick Games", "Brain Teasers"],
    rules: [
      "Turn over two cards.",
      "If they match, you keep the pair and go again.",
      "If they don’t, have a good look: they flip back and it’s the other player’s turn.",
      "Most pairs when the table is clear wins.",
    ],
    options: [
      { key: "pairs", label: "How many pairs?", initial: 10, choices: [8, 10, 12].map((n) => ({ value: n, label: `${n} pairs` })) },
    ],
  },
  {
    slug: "mastermind",
    name: "Mastermind",
    blurb: "One keeps a secret. One ruins it with logic.",
    goal: "Crack the secret row of four colours before you run out of guesses.",
    minutes: "5–10 min",
    hue: "pink",
    categories: ["Brain Teasers", "Strategy"],
    starter: "Who hides the secret code?",
    rules: [
      "The code maker picks four pegs in secret, then passes the screen over.",
      "The code breaker guesses four pegs in order. A guess may repeat colours.",
      "A solid red dot means one peg is the right colour in the right place.",
      "A hollow dot means one peg is a right colour in the wrong place. Dots don’t say which peg they mean.",
      "Crack the code in time and the breaker wins. Run out of guesses and the maker wins. A rematch swaps the roles.",
    ],
    options: [
      { key: "guesses", label: "Guesses allowed", initial: 10, choices: [8, 10, 12].map((n) => ({ value: n, label: `${n}` })) },
      { key: "repeats", label: "Can the code repeat a colour?", initial: "yes", choices: [{ value: "yes", label: "Yes" }, { value: "no", label: "No, easier" }] },
    ],
  },
  {
    slug: "mancala",
    name: "Mancala",
    blurb: "Gardening, but with grudges.",
    goal: "Get the most stones into your store.",
    minutes: "10 min",
    hue: "butter",
    categories: ["Strategy", "Classic Games", "Family Games"],
    rules: [
      "Player 1 owns the bottom row and the store on the right. Player 2 owns the top row and the store on the left.",
      "Pick one of your pits. Its stones are dropped one by one into the next pits, anticlockwise, including your own store but never your rival’s.",
      "If your last stone lands in your store, go again.",
      "If your last stone lands in an empty pit of yours, you capture it and everything in the pit opposite. There has to be something there to capture.",
      "When one row is completely empty the game ends, and stones left in the other row go to its owner. Most stones wins.",
    ],
    options: [
      { key: "stones", label: "Stones in each pit", initial: 4, choices: [3, 4, 5, 6].map((n) => ({ value: n, label: `${n}` })) },
    ],
  },
  {
    slug: "gomoku",
    name: "Gomoku",
    blurb: "Tic-tac-toe went to university.",
    goal: "Line up five of your stones in a row.",
    minutes: "10–20 min",
    hue: "sage",
    categories: ["Strategy", "Classic Games"],
    starter: "Who plays black, and goes first?",
    rules: [
      "Black starts. Take turns placing one stone where two lines cross. Stones never move.",
      "Five in a row wins: across, up and down, or on a diagonal. More than five counts too.",
      "Watch for a row of three with space at both ends. Leave it alone and it becomes a four you can’t stop.",
      "If all 225 points are full with no five, it’s a draw, and you both deserve a biscuit.",
    ],
  },
  {
    slug: "sos",
    name: "SOS",
    blurb: "Three letters. Endless arguments.",
    goal: "Spell the most SOSes.",
    minutes: "5–15 min",
    hue: "lavender",
    categories: ["Quick Games", "Family Games"],
    rules: [
      "On your turn, choose S or O and write it in any empty square.",
      "Finish an S-O-S in a straight line, across, down or diagonal, and you score a point and go again.",
      "One letter can finish several at once. They all count.",
      "It doesn’t matter who wrote the other letters. Whoever finishes the word gets the point.",
      "When the page is full, most points wins.",
    ],
    options: [
      { key: "size", label: "How big?", initial: 5, choices: [4, 5, 6, 7, 8].map((n) => ({ value: n, label: `${n} × ${n}` })) },
    ],
  },
  {
    slug: "pig-dice",
    name: "Pig Dice",
    blurb: "Just one more roll. Famous last words.",
    goal: "Bank enough points before your luck runs out.",
    minutes: "5–10 min",
    hue: "pink",
    categories: ["Quick Games", "Family Games"],
    rules: [
      "Roll as many times as you dare. Everything you roll goes into the pot.",
      "Hold to bank the pot. Banked points are safe, and it’s the other player’s turn.",
      "Roll a one and the pig eats the whole pot. Your turn is over.",
      "With two dice, a single one loses the pot. Two ones lose everything you’ve banked as well.",
      "First to bank the winning score wins.",
    ],
    options: [
      { key: "dice", label: "How many dice?", initial: 1, choices: [{ value: 1, label: "One" }, { value: 2, label: "Two, riskier" }] },
      { key: "target", label: "Points to win", initial: 50, choices: [25, 50, 100, 200].map((n) => ({ value: n, label: `${n}` })) },
    ],
  },
  {
    slug: "rock-paper-scissors",
    name: "Rock Paper Scissors",
    blurb: "The official way to decide who does the dishes.",
    goal: "Out-guess the other player, round after round.",
    minutes: "2–5 min",
    hue: "blue",
    categories: ["Quick Games", "Classic Games", "Family Games"],
    luckyStart: "Pip picks who chooses first.",
    rules: [
      "One at a time, choose a hand in secret while the other person looks away. Then both hands are shown together.",
      "Rock beats scissors, scissors beat paper, paper beats rock.",
      "The same hand twice is a draw. Drawn rounds don’t count, so play another.",
      "Win more than half the rounds to take the tournament. A best of ten can end five all.",
      "You take turns choosing first. It makes no difference, but it feels fair.",
    ],
    options: [
      { key: "best", label: "How long?", initial: 3, choices: [3, 5, 10].map((n) => ({ value: n, label: `Best of ${n}` })) },
    ],
  },
  {
    slug: "pentago",
    name: "Pentago",
    blurb: "You had a plan. Then the board turned around.",
    goal: "Line up five marbles, with a twist.",
    minutes: "10–15 min",
    hue: "butter",
    categories: ["Strategy", "Brain Teasers"],
    rules: [
      "Every turn has two halves. First put a marble in any empty hole.",
      "Then turn any one of the four blocks a quarter turn, either way. It doesn’t have to be the block you played in.",
      "Five in a row wins: across, up and down, or on a diagonal.",
      "If your marble makes five before you turn anything, you win on the spot.",
      "If your turn lines up five for the other player, they win. If it lines up five for both of you, it’s a draw. So is a full board.",
    ],
  },
  {
    slug: "ludo",
    name: "Ludo",
    blurb: "Four little friends, one long walk, zero mercy.",
    goal: "Walk all four tokens around the board and home.",
    minutes: "20–30 min",
    hue: "sage",
    categories: ["Family Games", "Classic Games"],
    rules: [
      "Player 1 sets off from the bottom left, Player 2 from the top right. Everyone walks clockwise.",
      "Roll a six to bring a token out of your yard. Otherwise pick any token and move it by the number you rolled.",
      "Land on a rival token and it goes all the way back to its yard. Tokens on a coloured start or a star are safe.",
      "A six, a capture or a token reaching home earns another roll. Three sixes in a row is too much luck, and ends your turn.",
      "After a full lap, tokens turn up their own coloured path. You need the exact number to step into the middle.",
      "If nothing can move, your turn passes by itself. First to bring all four home wins.",
    ],
  },
  {
    slug: "shut-the-box",
    name: "Shut the Box",
    blurb: "Nine little doors. The dice have opinions.",
    goal: "Leave the fewest points standing.",
    minutes: "5–10 min",
    hue: "lavender",
    categories: ["Quick Games", "Family Games", "Classic Games"],
    rules: [
      "Roll the dice, then shut any open tiles that add up to exactly your total. A 9 could be 9, or 4 + 5, or 2 + 3 + 4.",
      "Keep rolling and shutting until no open tiles can make your total.",
      "Once 7, 8 and 9 are shut you may roll just one die.",
      "The tiles still standing are added up, and that’s your score for the round. Shut all nine and you score zero.",
      "You each get one turn a round. The lowest total at the end wins.",
    ],
    options: [
      { key: "rounds", label: "How many rounds?", initial: 3, choices: [{ value: 1, label: "One" }, { value: 3, label: "Three" }, { value: 5, label: "Five" }] },
    ],
  },
  {
    slug: "hangman",
    name: "Hangman",
    blurb: "Save Pip. He didn’t read the balloon instructions.",
    goal: "Guess the word before the balloons run out.",
    minutes: "3–5 min",
    hue: "blue",
    categories: ["Quick Games", "Classic Games", "Family Games", "Brain Teasers"],
    rules: [
      "Guess one letter at a time. Every wrong guess pops one of Pip’s balloons.",
      "With a word from the box, you both guess the same word. A right letter shows up everywhere it appears and you go again. A miss passes the turn.",
      "When the word is complete, whoever found more letters wins. If the balloons run out first, nobody does.",
      "With “We write our own”, whoever goes first makes up a word in secret and the other player does all the guessing. The guesser wins by finishing the word, the word maker by popping every balloon. A rematch swaps the roles.",
      "You can use the letters on the screen or a keyboard.",
    ],
    options: [
      { key: "source", label: "Where does the word come from?", initial: "any", choices: [{ value: "any", label: "Surprise us" }, ...Object.keys(TOPICS).map((topic) => ({ value: topic, label: topic })), { value: "own", label: "We write our own" }] },
      { key: "misses", label: "How many balloons?", initial: 8, choices: [6, 8, 10].map((n) => ({ value: n, label: `${n}` })) },
    ],
  },
  {
    slug: "crazy-eights",
    name: "Crazy Eights",
    blurb: "All the cards behave, except four of them.",
    goal: "Be first to get rid of every card.",
    minutes: "10 min",
    hue: "pink",
    categories: ["Family Games", "Classic Games"],
    rules: [
      "Play a card that matches the top of the pile, by suit or by rank.",
      "Eights go on anything. Play one and you choose the suit that comes next.",
      "Can’t play, or don’t want to? Draw one card. You may play straight away if something fits, or pass.",
      "If the stock runs out, the pile is shuffled and turned over to make a new one.",
      "Pass the screen after each turn so nobody sees your hand.",
      "First to run out of cards wins. If neither of you can play or draw, whoever holds fewer cards wins.",
    ],
    options: [
      { key: "cards", label: "Cards to start with", initial: 7, choices: [5, 7, 9].map((n) => ({ value: n, label: `${n}` })) },
    ],
  },
  {
    slug: "backgammon",
    name: "Backgammon",
    blurb: "Five thousand years of blaming the dice.",
    goal: "Walk all 15 checkers home, then off the board.",
    minutes: "15–30 min",
    hue: "butter",
    categories: ["Strategy", "Classic Games"],
    rules: [
      "Player 1 walks anticlockwise to the bottom right, Player 2 clockwise to the top right. The number under your name is how far you have left.",
      "Roll two dice and move a checker for each one. You can use both on the same checker. A double gives you four moves.",
      "Land on any point except one held by two or more rival checkers.",
      "Land on a rival standing alone and it goes to the bar, in the middle. A checker on the bar must come back in on the far side before anything else of yours moves.",
      "Use both dice if you possibly can. If only one will go, it has to be the larger. You can undo until you press Done.",
      "When all 15 are in your home corner, take them off with exact numbers. A number bigger than you need takes off your furthest checker.",
      "First to clear all 15 wins. If the other player hasn’t taken any off, that’s a gammon.",
    ],
  },
  {
    slug: "nine-mens-morris",
    name: "Nine Men’s Morris",
    blurb: "Romans played this instead of checking their phones.",
    goal: "Make rows of three to take their pieces.",
    minutes: "10–20 min",
    hue: "sage",
    categories: ["Strategy", "Classic Games", "Brain Teasers"],
    rules: [
      "First, take turns placing your nine pieces on any empty dots.",
      "Three in a row along a line is a mill. Make one and you take a rival piece off the board.",
      "Pieces in a mill are safe, unless every rival piece is in one.",
      "When all the pieces are down, slide one along a line to a neighbouring dot each turn. You can open a mill and close it again for another capture.",
      "Down to three pieces? Yours can fly to any empty dot.",
      "You win when your rival has two pieces left or can’t move. Fifty turns each without a capture is a draw.",
    ],
  },
  {
    slug: "guess-who",
    name: "Guess Who?",
    blurb: "Rude questions about hats, asked politely.",
    goal: "Work out who the other player is hiding.",
    minutes: "5–10 min",
    hue: "lavender",
    categories: ["Family Games", "Brain Teasers", "Quick Games"],
    starter: "Who asks first?",
    rules: [
      "You each get a secret person. Look at your card while the other player looks away, and remember who you are.",
      "On your turn, ask one yes or no question out loud, like “Is your person wearing a hat?” The other player answers truthfully.",
      "Tap the faces it rules out to turn them down. Tap one again to bring it back.",
      "Then end your turn. The board swaps to show the other player’s faces.",
      "Sure who it is? Press “I know who it is!” and choose. Get it right and you win. Get it wrong and you lose, so be sure.",
      "If you forget your person, check your card again. The screen has to be passed to you first.",
    ],
  },
  {
    slug: "word-duel",
    name: "Word Duel",
    blurb: "Same word. Same six tries. Very different faces.",
    goal: "Find the hidden word in fewer guesses.",
    minutes: "5–10 min",
    hue: "pink",
    categories: ["Brain Teasers", "Quick Games"],
    starter: "Who solves it first?",
    rules: [
      "You both solve the same five-letter word, one after the other, on your own boards.",
      "Type a real word and press Enter. You get six tries.",
      "Green means the letter is in the right place. Yellow means it’s in the word, but somewhere else. Grey means it isn’t there, or not that many times.",
      "When the first player is done, hide the board and pass the screen. No hints, no humming.",
      "Fewer guesses wins. The same number is a draw, and so is nobody finding it.",
    ],
  },
  {
    slug: "categories",
    name: "Categories",
    blurb: "Name an animal beginning with K. Quickly. No, not “kow”.",
    goal: "Think of answers nobody else will.",
    minutes: "5–15 min",
    hue: "blue",
    categories: ["Family Games", "Brain Teasers", "Quick Games"],
    starter: "Who writes first?",
    rules: [
      "Each round has one letter and six topics. Write something for each that starts with the letter.",
      "Take turns with the screen. The clock starts when you tap, and whatever you’ve written when it runs out is what counts.",
      "“The” and “a” don’t matter: The Lion King works for L, and for T.",
      "Then check the answers together. Tap one to cross it out if you both agree it’s nonsense.",
      "An answer nobody else had scores 10. The same answer scores 5 each. Blanks and wrong letters score nothing.",
      "Most points after the last round wins.",
    ],
    options: [
      { key: "rounds", label: "How many rounds?", initial: 3, choices: [{ value: 1, label: "One" }, { value: 3, label: "Three" }, { value: 5, label: "Five" }] },
      { key: "seconds", label: "Time to write", initial: 90, choices: [60, 90, 120].map((n) => ({ value: n, label: `${n} seconds` })) },
    ],
  },
  {
    slug: "trivia-duel",
    name: "Trivia Duel",
    blurb: "Finally, a use for everything you half remember.",
    goal: "Get more questions right than the other player.",
    minutes: "5–10 min",
    hue: "butter",
    categories: ["Brain Teasers", "Family Games", "Quick Games"],
    starter: "Who answers first?",
    rules: [
      "Take turns answering a question. Each has four answers and only one is right.",
      "In every round you both get a question on the same topic, so it’s fair.",
      "Your first tap is your answer. The right one is shown before you move on.",
      "Most right answers at the end wins. Level scores are a draw.",
      "No phones. Pip is watching.",
    ],
    options: [
      { key: "topic", label: "What about?", initial: "all", choices: [{ value: "all", label: "A bit of everything" }, ...TRIVIA_TOPICS.map((t) => ({ value: t, label: t }))] },
      { key: "questions", label: "Questions each", initial: 5, choices: [5, 8, 10].map((n) => ({ value: n, label: `${n}` })) },
    ],
  },
];

export const findGame = (slug: string) => GAMES.find((g) => g.slug === slug);
