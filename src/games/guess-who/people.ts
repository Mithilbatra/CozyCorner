export type HairStyle = "short" | "long" | "curly" | "bun" | "spiky" | "bald";
export type HairColour = "black" | "brown" | "blonde" | "red" | "grey";

export interface Person {
  name: string;
  skin: 0 | 1 | 2 | 3 | 4;
  style: HairStyle;
  hair: HairColour;
  shirt: "coral" | "blue" | "sage" | "butter" | "lavender";
  has: ("glasses" | "hat" | "beard" | "moustache" | "earrings" | "freckles" | "scarf")[];
}

const person = (name: string, skin: Person["skin"], style: HairStyle, hair: HairColour, shirt: Person["shirt"], ...has: Person["has"]): Person => ({ name, skin, style, hair, shirt, has });

/** Two dozen neighbours, mixed so that most questions rule out a useful number of them. */
export const PEOPLE: Person[] = [
  person("Amir", 3, "short", "black", "sage", "beard"),
  person("Bea", 0, "curly", "red", "butter", "freckles", "earrings"),
  person("Carlos", 2, "short", "brown", "coral", "moustache", "hat"),
  person("Dev", 3, "spiky", "black", "blue", "glasses"),
  person("Elsie", 1, "bun", "grey", "lavender", "glasses", "earrings"),
  person("Farah", 2, "long", "brown", "sage", "scarf"),
  person("Gus", 0, "bald", "grey", "blue", "moustache"),
  person("Hana", 1, "long", "black", "coral", "hat"),
  person("Ivy", 0, "long", "blonde", "sage", "freckles", "glasses"),
  person("Jonah", 1, "curly", "brown", "butter", "beard", "glasses"),
  person("Kofi", 4, "short", "black", "lavender", "scarf"),
  person("Lola", 2, "curly", "blonde", "blue", "earrings", "hat"),
  person("Mei", 1, "bun", "black", "butter", "scarf", "freckles"),
  person("Nico", 1, "spiky", "red", "coral", "freckles"),
  person("Olive", 4, "curly", "black", "coral", "earrings"),
  person("Priya", 3, "long", "black", "lavender", "earrings", "glasses"),
  person("Quinn", 0, "short", "red", "blue", "scarf", "hat"),
  person("Rosa", 2, "bun", "brown", "coral", "earrings", "scarf"),
  person("Stan", 1, "bald", "blonde", "sage", "beard"),
  person("Theo", 4, "bald", "black", "butter", "glasses", "beard"),
  person("Uma", 3, "bun", "red", "sage", "hat"),
  person("Vera", 0, "short", "grey", "butter", "scarf", "glasses"),
  person("Walt", 0, "spiky", "grey", "lavender", "moustache", "beard"),
  person("Yann", 1, "short", "blonde", "blue", "moustache", "freckles"),
];

/** Said aloud across the table, so these are only here to get people started. */
export const IDEAS = [
  "Does your person wear glasses?", "Is your person wearing a hat?", "Does your person have curly hair?", "Is your person’s hair black?", "Has your person got a beard?",
  "Does your person have freckles?", "Is your person wearing a scarf?", "Can you see any earrings?", "Is your person’s shirt blue?", "Is your person bald?",
];
