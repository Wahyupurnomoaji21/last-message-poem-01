// last-message-poem-01 — A Poem for the Last Message You Never Sent
// Writes ONE original poem (English, free verse) to /output/entry.txt.
// Deterministic: the same poem, byte-for-byte, on every run. No network,
// no extra files, no randomness — the poem is a literal string below.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Drafts (2:13 a.m.)

The phone lights the ceiling at 2:13 a.m.,
a small moon I keep waking.
Three words in the box. I miss you.
My thumb hovers over send the way it hovered
over your coat the night you left it on my chair —
afraid to touch it, afraid to let it go.

I delete the period. I delete the you.
I miss — and then nothing, the cursor blinking
like a heart that forgot the next beat.
A truck sighs past on the wet street.
Somewhere, a dog dreams out loud.

You are asleep in a bed I no longer know,
your phone face-down and charging, silent.
If I send it, morning will read it as a question
I cannot answer. If I don't, the words stay here,
folded small in the drafts folder, beside
happy birthday, typed twice and never sent,
beside I'm sorry, beside come home.

I press delete until the box is empty,
until the screen goes dark and the ceiling
is only ceiling again. The message stays
where all my bravest sentences live:
unsent, unfinished, and entirely true.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
