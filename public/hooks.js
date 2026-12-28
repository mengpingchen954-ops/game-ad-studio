// Adapted from athm793/meta-ads-scraper, src/lib/hooks.ts (737feeed).
// Copyright 2026 athm793. Apache-2.0, see LICENSE-hooks.txt and NOTICE.txt.
// Changes: remove TypeScript declarations and unrelated UI functions.
// Leading emoji / pictographic detection
const LEADING_EMOJI = /^\s*(?:[←-⇿⌀-➿⬀-⯿️‍]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF])/;

const RULES = [
  { key: 'question', test: (t) => t.includes('?') },
  { key: 'howto', test: (t) => /\b(how to|how i|how we|ways? to|steps to|guide to|tips? to)\b/i.test(t) },
  { key: 'offer', test: (t) => /(\d+%\s*off|\bfree\b|\bsave\b|\bdeal\b|\bsale\b|\bdiscount\b|\bbogo\b|\bcoupon\b|\bpromo\b|% off)/i.test(t) },
  { key: 'urgency', test: (t) => /\b(now|today|hurry|limited|last chance|ends?(\s+soon)?|don'?t miss|act fast|while (stocks|supplies)|before (it'?s|they'?re)|ending soon|only \d)\b/i.test(t) },
  { key: 'curiosity', test: (t) => /\b(\d+\s+(ways|reasons|things|tips|secrets|mistakes|hacks)|secret|nobody|no one|what (no one|nobody)|the truth|this is why|you won'?t believe)\b/i.test(t) },
  { key: 'stat', test: (t) => /(\d+%|\$\s?\d|\d{3,}|\d+x\b|\bup to \d|\d+\s?(million|billion|k\b))/i.test(t) },
  { key: 'social', test: (t) => /\b(join|thousands|millions|loved by|trusted by|rated|reviews?|\d+\s+(customers|users|people|members))\b/i.test(t) },
  { key: 'emoji', test: (t) => LEADING_EMOJI.test(t) },
];

/** All angles a hook matches (always at least one — falls back to "statement"). */
function classifyHook(text) {
  const matches = RULES.filter((r) => r.test(text)).map((r) => r.key);
  return matches.length ? matches : ['statement'];
}


