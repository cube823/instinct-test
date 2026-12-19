"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getStats, getResult } from "@/lib/api";

const TYPE_NAME_MAP: Record<string, string> = {
  crazySurvival: "미친생존",
  realSurvival: "찐생존",
  crazyReproduction: "미친번식",
  realReproduction: "찐번식",
  half: "반반형",
  balanced: "균형형",
};

// 도전장(?challenge=)·추천(?ref=) 파라미터를 저장하고, 도전자가 있으면 맨 위에 띠를 띄운다
export function ChallengeBanner() {
  const searchParams = useSearchParams();
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    const refId = searchParams.get("ref");
    if (refId) sessionStorage.setItem("instinct-ref", refId);

    const challengeId = searchParams.get("challenge");
    if (!challengeId) return;
    sessionStorage.setItem("challenge-opponent", challengeId);
    getResult(challengeId).then((data) => {
      const type = data && TYPE_NAME_MAP[data.result_type];
      if (type) setName(`${type}${data.gender === "male" ? "남" : "녀"}`);
    });
  }, [searchParams]);

  if (!name) return null;
  return (
    <div className="relative z-10 bg-gradient-to-r from-[#3A55C9] to-[#FF2A1B] px-6 py-4 text-center text-white">
      <p className="text-base font-bold">{name}이 도전장을 보냈어요</p>
      <p className="mt-1 text-sm text-white/80">검사를 마치면 결과를 비교할 수 있어요</p>
    </div>
  );
}

export function ParticipantCount() {
  const [total, setTotal] = useState(0);
  useEffect(() => {
    getStats().then((s) => s && setTotal(s.total));
  }, []);
  if (total <= 0) return null;
  return <p className="mt-1 text-[13px] text-[#8A8D98] md:text-sm">지금까지 {total.toLocaleString()}명이 참여했어요</p>;
}
