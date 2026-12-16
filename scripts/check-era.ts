// 실행: npx tsx scripts/check-era.ts
import assert from "node:assert/strict";
import { ERAS, rollEra, pickEra } from "../src/lib/era";

const era = (id: string) => ERAS.find((e) => e.id === id)!;

// 미친생존(50/10): 빙하기에서 끝까지 살지만 자손 0명
const crazySurvival = rollEra({ survival: 50, reproduction: 10 }, era("iceAge"));
assert.deepEqual([crazySurvival.survivalPct, crazySurvival.kids, crazySurvival.outcome], [100, 0, "alone"]);
// 미친번식(10/50): 어느 시대든 생존 0% → 사망
for (const e of ERAS) assert.equal(rollEra({ survival: 10, reproduction: 50 }, e).outcome, "dead");
// 만점(50/50): 조선시대 최대 자손 8명
assert.equal(rollEra({ survival: 50, reproduction: 50 }, era("joseon")).kids, 8);
// 균형 중간(30/30): 좀비는 사망, 조선은 자손 남김
assert.equal(rollEra({ survival: 30, reproduction: 30 }, era("zombie")).outcome, "dead");
assert.equal(rollEra({ survival: 30, reproduction: 30 }, era("joseon")).outcome, "thrive");
// 다시 돌리기는 직전 시대를 피한다
for (let i = 0; i < 1000; i++) assert.notEqual(pickEra("joseon").id, "joseon");
assert.equal(pickEra(undefined, () => 0).id, ERAS[0].id);
assert.equal(pickEra(undefined, () => 0.9999).id, ERAS[ERAS.length - 1].id);

// 시대별 결과 분포 (성향 모델 10만 명, 밸런스 확인용)
const clamp = (x: number) => Math.min(5, Math.max(1, Math.round(x)));
const axis = () => {
  const mu = 1.5 + Math.random() * 3;
  return Array.from({ length: 10 }, () => clamp(mu + (Math.random() * 2 - 1))).reduce((a, b) => a + b);
};
for (const e of ERAS) {
  const n = { thrive: 0, alone: 0, dead: 0 };
  for (let i = 0; i < 100_000; i++) n[rollEra({ survival: axis(), reproduction: axis() }, e).outcome]++;
  console.log(e.id.padEnd(7), Object.entries(n).map(([k, v]) => `${k} ${(v / 1000).toFixed(1)}%`).join(" / "));
}
console.log("ok");
