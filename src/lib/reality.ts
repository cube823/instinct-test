import { norm } from "./fitness";

export interface Reality {
  claimed: number; // 본능이 말하는 버팀(개월): 생존 점수 0~1 → 0~12
  real: number; // 비상금 ÷ 월 지출(개월, 버림)
  gap: "over" | "match" | "under"; // 현실이 본능보다 길다 / 비슷하다 / 짧다
}

// 금액 단위는 만원. 월 지출이 0 이하면 계산하지 않는다.
export function checkReality(survival: number, savings: number, monthly: number): Reality | null {
  if (!(monthly > 0) || !(savings >= 0)) return null;
  const claimed = Math.round(norm(survival) * 12);
  const real = Math.floor(savings / monthly);
  const gap = real - claimed >= 3 ? "over" : claimed - real >= 3 ? "under" : "match";
  return { claimed, real, gap };
}
