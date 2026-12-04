/**
 * Child-safety filter for free-text team names (they are shown on the projector).
 * Matching ignores case, spacing, punctuation and common look-alike swaps (4 for a,
 * 0 for o, $ for s ...). Long, unambiguous words match anywhere in the name; short
 * words that sit inside harmless words ("class", "assassin" style) only match as whole words.
 * The teacher can still rename or remove any team, so this is a safety net, not a gate.
 */
const ANYWHERE = [
  "fuck", "shit", "bitch", "bastard", "asshole", "arsehole", "dickhead", "bollock", "wanker", "slut", "whore",
  "nigg", "faggot", "retard", "twat", "porn", "penis", "vagina", "rapist", "nazi", "hitler", "cocaine",
  "suicide", "killyourself", "kys", "pedo", "molest", "bullshit", "motherfu", "dumbass", "jackass", "shitty",
];
const WHOLE_WORD = [
  "cunt", "ass", "arse", "damn", "hell", "piss", "crap", "dick", "cock", "sex", "sexy", "tit", "tits", "boob", "boobs",
  "butt", "fag", "gay", "kill", "die", "dead", "drug", "drugs", "weed", "beer", "drunk", "idiot", "stupid",
  "dumb", "loser", "hate", "rape", "nude", "naked", "fart", "poop", "pee", "ugly", "fat", "gun", "bomb",
];

const LOOKALIKE: Record<string, string> = {
  "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "@": "a", "$": "s", "!": "i", "+": "t",
};

function squash(s: string): string {
  return s
    .toLowerCase()
    .split("")
    .map((c) => LOOKALIKE[c] ?? c)
    .join("")
    .replace(/[^a-z]/g, "");
}

/** True when the name looks unsuitable for a classroom screen. */
export function isRudeName(name: string): boolean {
  const squashed = squash(name);
  if (ANYWHERE.some((w) => squashed.includes(w))) return true;
  // Whole-word check on the original words (also with look-alike swaps), plus the run-together form.
  const words = name
    .toLowerCase()
    .split(/[^a-z0-9@$!+]+/)
    .filter(Boolean)
    .map((w) => squash(w));
  if (words.some((w) => WHOLE_WORD.includes(w))) return true;
  return WHOLE_WORD.includes(squashed);
}
