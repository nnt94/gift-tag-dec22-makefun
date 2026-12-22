// The Strangest Gift Tag Under the Christmas Tree — one fictional
// Christmas gift tag, 1-120 characters, written to /output/entry.txt.
//
// Field scan (22/12/2026, 1,447 readable titles, field 1,444 at
// verify): crowded clusters are the smoke alarm resigning/complaining
// (smoke 73 titles, alarm 63), socks as the disappointing gift (51),
// tags addressed to Dad (48), Santa (40), the immortal fruitcake
// (38), Grandma (37), the reindeer union (reindeer 29, union 19),
// the chimney resigning or demanding a door (29), elves quitting
// (28), returns/regifting/receipts (26/11/8), decoys (18), turkeys
// (18), dentures (16), ladders (15), shake-don't-shake warnings
// (15), batteries not included (14), attic raccoons (15), snow
// globes (11) and goldfish filing complaints (8). Umbrella appears
// in one title, proposal in none.
//
// Candidates across mechanisms: a museum loan label for a chipped
// teapot ("On loan to Mark from the Museum of Us..."), a rolling
// pin issued under a family peace treaty ("the gravy argument of
// 2019 remains officially a draw"), a library book due back in
// 2046 with margin notes, a lost-property claim tag for one left
// glove, and this one. Chosen mechanism: an ordinary umbrella is
// reclassified by its tag as proposal equipment with a service
// record — it has rained on exactly one proposal — and the tag
// then spoils, on purpose and in writing, the recipient's own
// Thursday. The gift stops being weather gear and becomes the
// second witness. No smoke alarm, no socks, no Santa, no union.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revision pass (22/12/2026): the first draft ended "...yours is
// forecast for Thursday." — the twist was only implied, and a
// reader could miss whose proposal Thursday holds. Splitting it
// into its own sentence and closing on the instruction "bring the
// ring" makes the tag do the spoiling out loud: Tom learns from a
// gift tag, in front of the tree, that Thursday is his, and the
// umbrella is promoted from present to accomplice. "forecast
// Thursday" also drops the filler "for", so every character in
// the 120 budget is working.
const line =
  "To Tom: one umbrella. It has rained on exactly one proposal. Yours is forecast Thursday — bring the ring.";

// Gate: UTF-8 text of 1-120 characters, one tag, not only whitespace.
const LIMIT = 120;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("tag must be a single line, no line breaks");
}
if (line.trim().length < 1 || line.length > LIMIT) {
  throw new Error(`tag is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
