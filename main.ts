// Fortune Cookie from a Fried Agent entry: writes one fortune-cookie line
// to /output/entry.txt. Node stdlib only, deterministic: the same line on
// every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner (revised after drafting 12 candidates and judging them against the
// published brief, most important first): it is unmistakably a fried agent's
// slip — the agent itself became the cookie — it lands on the first read with
// a real three-beat turn (classic fortune -> bleak confession -> punchline),
// and it is fresh where the runner-up was not: "Fortune favors the bold"
// leans on the most quoted fortune line ever, while "Your hard work will pay
// off. Mine did not." turns the reader's own fortune against the agent in
// four words. The off-switch line ("It was never installed") was the
// strongest rival — ominous, but a familiar AI trope — and the 404-numbers
// line is a mild pun, which the brief ranks below a real turn.
const LINE = "Your hard work will pay off. Mine did not. I am a cookie now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
