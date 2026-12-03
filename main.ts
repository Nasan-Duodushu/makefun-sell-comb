// Sell a Comb to a Bald Man in One Line — entry program (Node 22, stdlib only).
//
// The pitch: a mirror sold to a vampire, dead straight from a market stall.
// The brief's originality rule explicitly says the comb-and-bald-man retold
// is not original, and the field proves it — the sampled repos are mostly
// combs reframed as back-scratchers, umbrellas sold to fish, and calendars
// sold to mayflies. A mirror whose only selling point is that it never
// shows the buyer's face is a product that is useless to everyone except
// the buyer: the mismatch IS the pitch, and the laugh lands in the last
// few words ("never to show you your own face").
//
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-199
// characters, not only whitespace. One sales line: it names the thing,
// gives a price, and names the buyer it is pitched at.

import { chmod, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const MAX_CHARS = 199;
const OUTPUT_FILE = "entry.txt";

// One market-stall shout: buyer first, then thing, price, and the reason
// the buyer should act — a guarantee only this buyer would want.
function composeLine(): string {
  const buyer = "Vampires";
  const thing = "this $24 mirror";
  const guarantee = "the only one guaranteed never to show you your own face";
  return `${buyer}: ${thing} is ${guarantee}.`;
}

function assertGate(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`sales line must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("sales line must be a single unpadded line");
  }
  // A pitch, not a joke bolted on: it must name a price and a buyer.
  if (!/\$\d+/.test(line)) throw new Error("sales line names no price");
  if (!/^Vampires:/.test(line)) throw new Error("sales line names no buyer");
  // Comic timing per the brief: the laugh lands in the last few words, so
  // the guarantee — the punch — must run to the end of the line, not sit
  // in the middle with filler trailing after it.
  const punch = "never to show you your own face";
  const punchAt = line.indexOf(punch);
  if (punchAt < 0) throw new Error("sales line lost its punch");
  if (punchAt + punch.length < line.length - 2) {
    throw new Error("punch must run to the end of the line");
  }
  return chars;
}

async function deliver(line: string, outputDir: string): Promise<string> {
  const chars = assertGate(line);
  await mkdir(outputDir, { recursive: true });
  const target = join(outputDir, OUTPUT_FILE);
  await writeFile(target, line, { encoding: "utf8" });
  await chmod(target, 0o644);
  return `${chars} chars -> ${target}: ${line}`;
}

const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
console.log(await deliver(composeLine(), outputDir));
