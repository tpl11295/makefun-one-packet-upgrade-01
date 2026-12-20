import { mkdirSync, writeFileSync } from "node:fs";

// One Packet, One Genius Upgrade — one sentence (<=180 chars) naming the
// single best real-world upgrade for a packet of instant noodles.
// Mechanism: technique (bloom the seasoning in hot chili crisp), not an
// ingredient list — a real chef move, one cheap step, concrete sensory
// payoff (glossy, smoky, deeper broth).
const LINE =
  "Bloom the seasoning in a spoonful of hot chili crisp before the water goes in, and the broth turns glossy, smoky, and ten times deeper.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 chars, got ${LINE.length}`);
}
// Gate also requires exactly one sentence: reject a second sentence-ender
// (a period/question/exclamation followed by a space and a capital is a
// new sentence; the abbreviation-free line above has exactly one).
const sentenceEnders = (LINE.match(/[.!?](?=\s|$)/g) || []).length;
if (sentenceEnders !== 1) {
  throw new Error(`entry must be one sentence, got ${sentenceEnders} sentence-enders`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
