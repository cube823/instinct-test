// 실행: npx tsx scripts/check-faction.ts
import assert from "node:assert/strict";
import { tallyFactions } from "../src/lib/faction";

assert.equal(tallyFactions(undefined), null);
assert.equal(tallyFactions([["survival", "male", 29]]), null); // 30명 미만 숨김

const rows: [string, string, number][] = [
  ["survival", "male", 20],
  ["reproduction", "male", 10],
  ["reproduction", "female", 25],
  ["balanced", "female", 5],
];
const all = tallyFactions(rows)!;
assert.equal(all.total, 60);
assert.deepEqual([all.survival, all.reproduction, all.balanced], [33, 58, 8]);
assert.equal(all.leader, "reproduction");
assert.equal(tallyFactions(rows, "male")!.leader, "survival");
assert.equal(tallyFactions(rows, "female")!.total, 30);
assert.equal(tallyFactions([["survival", "male", 15], ["reproduction", "male", 15]])!.leader, null);
console.log("ok");
