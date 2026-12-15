import type { Scores } from "./scoring";

export type FitnessTier = "SSS" | "SS" | "S" | "A" | "B" | "C" | "D" | "F";

export interface Fitness {
  score: number; // 0-100
  tier: FitnessTier;
  comment: string;
  weakness: string | null;
}

// 다윈 적합도 = 살아남을 확률 × 자손을 남길 확률.
// 한쪽 축이 바닥이면 다른 쪽이 만점이어도 0에 가깝다 → 곱의 제곱근(기하평균)으로 0-100 정규화.
// 기준선: 축별 성향(1.5~4.5)+응답 흔들림(±1) 모델 시뮬레이션에서
// F 5% / D 10% / C 20% / B 30% / A 20% / S 10% / SS 4% / SSS 1%가 되도록 잡음.
// ponytail: 모델 기준 티어. 참여자가 충분히 쌓이면 실제 분포로 기준선 재조정 (docs/PLAN-fitness.md 2단계)
const TIERS: { min: number; tier: FitnessTier; comment: string }[] = [
  { min: 84, tier: "SSS", comment: "진화가 직접 설계한 인간. 유전자 박물관 소장 대상" },
  { min: 76, tier: "SS", comment: "어느 시대에 떨어져도 살아남고 자손도 남긴다" },
  { min: 66, tier: "S", comment: "생존도 번식도 상위권. 무리의 우두머리감" },
  { min: 54, tier: "A", comment: "무리 안에서 무난하게 대를 잇는 타입" },
  { min: 39, tier: "B", comment: "평범한 호모 사피엔스. 그래서 지금까지 살아남았다" },
  { min: 29, tier: "C", comment: "한쪽 본능에 너무 몰빵했다. 진화가 걱정하는 중" },
  { min: 22, tier: "D", comment: "유전자가 다음 세대로 갈지 불투명하다" },
  { min: 0, tier: "F", comment: "진화의 막다른 골목. 하지만 화석은 남는다" },
];

export const norm = (axis: number) => Math.min(Math.max((axis - 10) / 40, 0), 1);

export function getFitness({ survival, reproduction }: Scores): Fitness {
  const s = norm(survival);
  const r = norm(reproduction);
  const score = Math.round(Math.sqrt(s * r) * 100);
  const { tier, comment } = TIERS.find((t) => score >= t.min)!;

  let weakness: string | null = null;
  // 정수 점수로 비교: 정규화 값끼리 빼면 16점 차가 0.3999…가 되어 경계에서 빠진다
  if (survival - reproduction >= 16) weakness = "끝까지 살아남지만 자손은 0명 엔딩";
  else if (reproduction - survival >= 16) weakness = "인기는 많은데 첫 겨울을 못 넘긴다";

  return { score, tier, comment, weakness };
}

// 참여자 중 나보다 적합도가 높은 사람 비율(%), 1~100으로 자름. 표본이 적으면 null → 화면에서 숨긴다.
// 통계는 내 결과 저장 전에 받고 60초 캐시되므로 표본에 내가 없을 수 있다 → 나를 더하지 않는다.
export const MIN_SAMPLE = 30;
export function topPercent(
  myScore: number,
  pairs: [number, number, number][] | undefined
): { total: number; top: number } | null {
  if (!pairs) return null;
  let total = 0;
  let higher = 0;
  for (const [survival, reproduction, count] of pairs) {
    total += count;
    if (getFitness({ survival, reproduction }).score > myScore) higher += count;
  }
  if (total < MIN_SAMPLE) return null;
  return { total, top: Math.min(100, Math.max(1, Math.ceil((higher / total) * 100))) };
}
