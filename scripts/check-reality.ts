// 실행: npx tsx scripts/check-reality.ts
import assert from "node:assert/strict";
import { checkReality } from "../src/lib/reality";

assert.equal(checkReality(50, 300, 0), null); // 월 지출 0
assert.equal(checkReality(50, -1, 100), null);
assert.deepEqual(checkReality(50, 300, 150), { claimed: 12, real: 2, gap: "under" }); // 미친생존인데 2개월
assert.deepEqual(checkReality(10, 1000, 100), { claimed: 0, real: 10, gap: "over" });
assert.deepEqual(checkReality(30, 1000, 170), { claimed: 6, real: 5, gap: "match" });
assert.equal(checkReality(30, 900, 100)!.gap, "over"); // 9 - 6 = 3 경계
assert.equal(checkReality(30, 300, 100)!.gap, "under"); // 6 - 3 = 3 경계
console.log("ok");
