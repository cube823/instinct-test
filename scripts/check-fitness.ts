// 실행: npx tsx scripts/check-fitness.ts
import assert from "node:assert/strict";
import { getFitness, topPercent } from "../src/lib/fitness";

assert.equal(getFitness({ survival: 50, reproduction: 50 }).tier, "SSS");
assert.equal(getFitness({ survival: 10, reproduction: 10 }).score, 0);
assert.equal(getFitness({ survival: 50, reproduction: 10 }).tier, "F"); // 미친생존 극단 = 자손 0
assert.equal(getFitness({ survival: 30, reproduction: 30 }).score, 50);
assert.equal(getFitness({ survival: 30, reproduction: 30 }).tier, "B");
assert.equal(getFitness({ survival: 50, reproduction: 15 }).weakness, "끝까지 살아남지만 자손은 0명 엔딩");
assert.equal(getFitness({ survival: 15, reproduction: 50 }).weakness, "인기는 많은데 첫 겨울을 못 넘긴다");
assert.equal(getFitness({ survival: 35, reproduction: 30 }).weakness, null);

// 백분위: 표본 30명 미만이면 숨김, 1~100%로 자름
assert.equal(topPercent(50, [[30, 30, 29]]), null);
assert.deepEqual(topPercent(100, [[50, 50, 1], [30, 30, 99]]), { total: 100, top: 1 });
assert.deepEqual(topPercent(0, [[10, 10, 1], [30, 30, 99]]), { total: 100, top: 99 });
assert.deepEqual(topPercent(50, [[50, 50, 10], [30, 30, 90]]), { total: 100, top: 10 });
assert.deepEqual(topPercent(0, [[30, 30, 30]]), { total: 30, top: 100 }); // 표본에 내가 없고 꼴찌여도 100% 이하
// 약점 경계: 16점 차는 양방향 모두 문구가 붙는다
assert.notEqual(getFitness({ survival: 38, reproduction: 22 }).weakness, null);
assert.notEqual(getFitness({ survival: 22, reproduction: 38 }).weakness, null);
assert.equal(getFitness({ survival: 37, reproduction: 22 }).weakness, null);

// 성향 모델 10만 명 티어 분포 (기준선 조정용: 목표 F5 D10 C20 B30 A20 S10 SS4 SSS1)
const dist: Record<string, number> = {};
const clamp = (x: number) => Math.min(5, Math.max(1, Math.round(x)));
const axis = () => {
  const mu = 1.5 + Math.random() * 3;
  return Array.from({ length: 10 }, () => clamp(mu + (Math.random() * 2 - 1))).reduce((a, b) => a + b);
};
for (let i = 0; i < 100_000; i++) {
  const t = getFitness({ survival: axis(), reproduction: axis() }).tier;
  dist[t] = (dist[t] ?? 0) + 1;
}
console.log("ok", Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, `${(v / 1000).toFixed(1)}%`])));
