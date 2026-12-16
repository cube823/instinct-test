import type { Scores } from "./scoring";
import { norm } from "./fitness";

export type Outcome = "thrive" | "alone" | "dead";

export interface Era {
  id: string;
  name: string;
  emoji: string;
  harsh: number; // 생존 지수: 클수록 생존 점수가 높아야 산다
  maxKids: number; // 이 시대에 남길 수 있는 최대 자손
  mate: number; // 번식 지수: 클수록 짝을 찾기 어렵다
  lines: Record<Outcome, string>;
}

// harsh·maxKids·mate는 성향 모델 10만 명 시뮬레이션(scripts/check-era.ts)으로 맞춤:
// 사망은 조선·AI 약 35%, 빙하기 약 55%, 좀비 약 60% — 가혹한 시대일수록 더 많이 죽되 한 문구에 몰리지 않게.
export const ERAS: Era[] = [
  {
    id: "iceAge",
    name: "빙하기",
    emoji: "❄️",
    harsh: 1.5,
    maxKids: 4,
    mate: 1.2,
    lines: {
      thrive: "매머드를 잡고 동굴 하나를 가문으로 채웠다",
      alone: "끝까지 혼자 살아남았다. 동굴 벽화만 남겼다",
      dead: "첫 눈보라에 화석이 되었다",
    },
  },
  {
    id: "joseon",
    name: "조선시대",
    emoji: "🏯",
    harsh: 1,
    maxKids: 8,
    mate: 1.5,
    lines: {
      thrive: "족보 한 페이지를 혼자 채운 문중의 시조",
      alone: "천수를 누렸으나 양자를 들였다",
      dead: "보릿고개를 넘지 못했다",
    },
  },
  {
    id: "zombie",
    name: "좀비 아포칼립스",
    emoji: "🧟",
    harsh: 1.6,
    maxKids: 2,
    mate: 1,
    lines: {
      thrive: "안전가옥에서 다음 세대를 키우는 중",
      alone: "벙커에 통조림과 함께 끝까지 버텼다",
      dead: "첫날 마트에서 물렸다",
    },
  },
  {
    id: "ai2035",
    name: "AI가 일자리를 대체한 2035년",
    emoji: "🤖",
    harsh: 1,
    maxKids: 2,
    mate: 1,
    lines: {
      thrive: "AI를 부리며 아이 둘을 키우는 중",
      alone: "기본소득으로 버티는 고양이 집사",
      dead: "프롬프트 엔지니어로 전직했다가 4개월 만에 대체됐다",
    },
  },
];

export interface EraResult {
  era: Era;
  survivalPct: number; // 0-100
  kids: number;
  outcome: Outcome;
  line: string;
}

export function rollEra(scores: Scores, era: Era): EraResult {
  const s = norm(scores.survival);
  const r = norm(scores.reproduction);
  const survival = Math.pow(s, era.harsh);
  const kids = Math.round(era.maxKids * Math.pow(r, era.mate) * survival);
  const outcome: Outcome = survival < 0.4 ? "dead" : kids > 0 ? "thrive" : "alone";
  return { era, survivalPct: Math.round(survival * 100), kids, outcome, line: era.lines[outcome] };
}

// 직전 시대와 다른 시대를 뽑는다 (다시 돌렸는데 같은 게 나오면 버튼이 고장난 것처럼 보임)
export function pickEra(exceptId?: string, rand: () => number = Math.random): Era {
  const pool = ERAS.filter((e) => e.id !== exceptId);
  return pool[Math.floor(rand() * pool.length)];
}
