"use client";

import { forwardRef } from "react";
import type { Fitness } from "@/lib/fitness";

export type CertFormat = "feed" | "story";

// CSS 크기 × pixelRatio 3 = 1080×1350(인스타 피드 4:5) / 1080×1920(스토리 9:16)
export const CERT_SIZE: Record<CertFormat, { width: number; height: number }> = {
  feed: { width: 360, height: 450 },
  story: { width: 360, height: 640 },
};
export const CERT_PIXEL_RATIO = 3;

interface Props {
  format: CertFormat;
  hideScores: boolean;
  typeName: string;
  subtitle: string;
  accent: string;
  survival: number;
  reproduction: number;
  fitness: Fitness;
  rank: { total: number; top: number } | null;
  host: string;
}

export const ShareCertificate = forwardRef<HTMLDivElement, Props>(function ShareCertificate(
  { format, hideScores, typeName, subtitle, accent, survival, reproduction, fitness, rank, host },
  ref
) {
  const { width, height } = CERT_SIZE[format];
  const story = format === "story";

  return (
    <div
      ref={ref}
      style={{ width, height }}
      // 스토리는 위아래 약 15%가 인스타 UI에 가려져 내용을 가운데로 모은다
      className={`bg-[#F5F0E8] text-[#2C2C35] flex flex-col items-center px-7 text-center ${story ? "justify-center gap-7" : "justify-between py-8"}`}
    >
      <p className="text-xs font-semibold tracking-[0.2em] text-[#B5A48A]">본능 테스트 인증서</p>

      <div className="w-full">
        <p className={`${story ? "text-4xl" : "text-3xl"} font-bold tracking-tight`} style={{ color: accent }}>
          {typeName}
        </p>
        <p className="text-sm text-[#8A8690] mt-2">{subtitle}</p>
        {!hideScores && (
          <p className="text-sm font-semibold mt-3">
            <span className="text-[#3D4D7A]">생존 {survival}</span>
            <span className="text-[#B5A48A] mx-2">·</span>
            <span className="text-[#FF2A1B]">번식 {reproduction}</span>
          </p>
        )}
      </div>

      <div className={`w-full rounded-2xl bg-[#2C2C35] text-white ${story ? "py-10" : "py-6"} px-5`}>
        <p className="text-xs text-white/60 mb-1">진화 적합도</p>
        <p className={`${story ? "text-7xl" : "text-6xl"} font-bold tracking-tight`}>
          {fitness.tier}
          {!hideScores && <span className="text-xl font-semibold text-white/60 ml-2">{fitness.score}점</span>}
        </p>
        {rank && (
          <p className="text-[#FFB703] font-semibold text-sm mt-2">
            참여자 {rank.total.toLocaleString()}명 중 상위 {rank.top}%
          </p>
        )}
        <p className="text-sm text-white/90 mt-3">{fitness.comment}</p>
        {fitness.weakness && <p className="text-sm text-[#FFB703] mt-2">⚠ {fitness.weakness}</p>}
      </div>

      <p className="text-xs text-[#B5A48A]">{host}에서 나도 해보기</p>
    </div>
  );
});
