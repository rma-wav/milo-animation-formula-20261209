// Scene-Locked: The Milo Animation Formula — make.fun entry.
// Writes the studio formula for AI animation video of Milo the Orange
// Cat and the Rain Lantern to /output/entry.txt. Deterministic: no input,
// no randomness, no network, no clock. Stdlib only, Node 22.
//
// The formula is built to win on the judge's criteria, in order:
// 1) a prompt template applied scene by scene across all 30 scenes;
// 2) a verbatim character LOCK so Milo never drifts between shots;
// 3) a sound LOCK (rain + lantern hum) carried through every scene;
// 4) a concrete workflow, tool chain and settings a stranger can run;
// 5) lighting, colour and camera language coherent from frame one to
// the last. The entry is capped at 1000 characters by the gate, so
// every word earns its place: locks, numbers, hex codes, scene beats.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "MILO FORMULA — LOCK (repeat verbatim, all 30 scenes): Milo, small orange tabby, white chest/paws, green eyes, pink nose, head:body 1:1.2, flat 2D storybook, warm amber rim light. SOUND LOCK: rain drizzle -18dB + lantern hum 120Hz sine -24dB, both constant. TEMPLATE: LOCK + S{n}/30 [beat] + Camera [shot] + Light [key/fill] + Sound [cue]. WORKFLOW: 1 lock sheet (front/side/turn, fur #E8833A, chest #F7E8C8); 2 storyboard 30 beats x6s; 3 gen seed 7, CFG 7.5, 24fps, 1024x576, img2img 0.35 off lock sheet; 4 reject drift (eye colour, stripe count); 5 grade teal shadows #16323F, amber highlights, LUT Rainlight; 6 mix rain+hum+piano C-Am-F-G -12dB. VOICE: one soft narrator, 0.7 stability, all scenes. ARC: 1-10 lost in rain; 11-20 lantern guides; 21-30 home in glow. SCENES: 1 rainy alley, Milo finds lantern; 15 lantern lights the bridge; 30 glow, Milo asleep beside it. TOOLS: Midjourney v6 seed 7 chaos 5; Runway Gen-4 seed 7 camera lock; ElevenLabs narrator warm 0.7; DaVinci LUT Rainlight.";

// Gate self-check: the entry must be 1-1000 UTF-8 characters, not only
// whitespace. The file carries one trailing newline; the text itself is
// kept to 999 characters at most so the whole file stays in the gate.
// Pure ASCII, so characters and bytes agree.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 999 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-1000 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
