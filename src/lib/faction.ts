import { MIN_SAMPLE } from "./fitness";

export type Axis = "survival" | "reproduction" | "balanced";
export type SeasonRow = [axis: string, gender: string, count: number];

export interface FactionTally {
  total: number;
  survival: number; // %
  reproduction: number; // %
  balanced: number; // %
  leader: Axis | null; // 생존파·번식파 중 앞선 쪽, 동률이면 null
}

const pct = (n: number, total: number) => (total ? Math.round((n / total) * 100) : 0);

// 이번 달 시즌 진영 집계. gender를 주면 그 성별만 센다. 표본 30명 미만이면 null.
export function tallyFactions(rows: SeasonRow[] | undefined, gender?: string): FactionTally | null {
  const sum = { survival: 0, reproduction: 0, balanced: 0 };
  for (const [axis, g, c] of rows ?? []) {
    if (gender && g !== gender) continue;
    if (axis in sum) sum[axis as Axis] += c;
  }
  const total = sum.survival + sum.reproduction + sum.balanced;
  if (total < MIN_SAMPLE) return null;
  return {
    total,
    survival: pct(sum.survival, total),
    reproduction: pct(sum.reproduction, total),
    balanced: pct(sum.balanced, total),
    leader:
      sum.survival === sum.reproduction ? null : sum.survival > sum.reproduction ? "survival" : "reproduction",
  };
}
