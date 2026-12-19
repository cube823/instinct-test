import { Suspense } from "react";
import Link from "next/link";
import { Noto_Sans_KR } from "next/font/google";
import { questions } from "@/data/questions";
import { ChallengeBanner, ParticipantCount } from "@/components/LandingClient";

const noto = Noto_Sans_KR({ weight: ["200", "300", "500", "700", "900"], subsets: ["latin"], display: "swap" });

const TYPES = [
  ["crazySurvival", "미친생존"],
  ["realSurvival", "찐생존"],
  ["balanced", "균형형"],
  ["half", "반반형"],
  ["realReproduction", "찐번식"],
  ["crazyReproduction", "미친번식"],
] as const;

const ERAS = [
  ["iceAge", "빙하기"],
  ["joseon", "조선시대"],
  ["zombie", "좀비 아포칼립스"],
  ["ai2035", "AI가 일자리를 대체한 2035년"],
] as const;

const CTA = "inline-flex items-center justify-center rounded-[14px] bg-[#EDEEF2] font-bold text-[#06070B] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function Home() {
  return (
    <div className={`${noto.className} min-h-screen overflow-hidden bg-[#06070B] text-[#EDEEF2] [word-break:keep-all]`}>
      <Suspense fallback={null}>
        <ChallengeBanner />
      </Suspense>

      {/* 첫 화면: 빛줄기 + 외곽선 글자 + 아치 액자 */}
      <section className="relative h-[760px] overflow-hidden md:h-[980px]">
        <div aria-hidden className="absolute -inset-[200px] flex rotate-[-28deg] justify-center gap-10 blur-[24px] md:-inset-[260px] md:gap-[90px] md:blur-[34px]">
          <div className="w-20 bg-gradient-to-b from-transparent via-[#3A55C9] to-transparent md:w-[170px]" />
          <div className="w-[100px] bg-gradient-to-b from-transparent via-[#FF2A1B] to-transparent md:w-[220px]" />
          <div className="w-[70px] bg-gradient-to-b from-transparent via-[#3A55C9] to-transparent md:w-[140px]" />
          <div className="hidden bg-gradient-to-b from-transparent via-[#FF2A1B] to-transparent md:block md:w-[200px]" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_42%,rgba(6,7,11,0),rgba(6,7,11,.9))] md:bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(6,7,11,0),rgba(6,7,11,.9))]" />

        <header className="absolute inset-x-3 top-3 z-[3] flex items-center justify-between rounded-[14px] border border-white/12 bg-[#0A0B10]/55 py-1.5 pl-4 pr-1.5 md:inset-x-auto md:left-1/2 md:top-6 md:w-[min(1280px,calc(100%-48px))] md:-translate-x-1/2 md:rounded-[18px] md:py-2.5 md:pl-6 md:pr-3">
          <span className="text-[15px] font-black tracking-[-0.02em] md:text-[17px]">본능 테스트</span>
          <nav className="hidden gap-7 text-sm md:flex">
            <a href="#types" className="text-[#A3A6B1] hover:text-white">유형</a>
            <a href="#result" className="text-[#A3A6B1] hover:text-white">결과</a>
          </nav>
          <Link href="/test" className={`${CTA} min-h-11 rounded-[10px] px-4 text-sm md:rounded-xl md:px-5`}>검사 시작</Link>
        </header>

        <div aria-hidden className="absolute inset-x-0 top-[250px] z-[1] flex flex-col items-center text-[128px] font-black leading-[0.95] tracking-[-0.07em] md:top-[330px] md:flex-row md:justify-between md:px-10 md:text-[clamp(160px,21vw,300px)] md:leading-none">
          <span className="text-transparent [-webkit-text-stroke:1.5px_#6E86F0] md:[-webkit-text-stroke:2px_#6E86F0]">생존</span>
          <span className="text-transparent [-webkit-text-stroke:1.5px_#FF5A4C] md:[-webkit-text-stroke:2px_#FF5A4C]">번식</span>
        </div>

        <figure className="landing-reveal absolute left-1/2 top-[92px] z-[2] m-0 -ml-[110px] w-[220px] overflow-hidden rounded-[110px_110px_18px_18px] shadow-[0_0_0_1px_rgba(255,255,255,.15),0_30px_80px_rgba(255,42,27,.35),0_-16px_80px_rgba(58,85,201,.35)] md:top-[150px] md:-ml-[190px] md:w-[380px] md:rounded-[190px_190px_24px_24px] md:shadow-[0_0_0_1px_rgba(255,255,255,.15),0_40px_120px_rgba(255,42,27,.35),0_-20px_120px_rgba(58,85,201,.35)]">
          <img
            src="/img/hero-tall.webp"
            alt="남색 밧줄과 붉은 실이 꼬여 만든 DNA 이중나선"
            fetchPriority="high"
            className="block h-[330px] w-full object-cover object-[center_35%] md:h-[560px]"
          />
        </figure>

        <div className="absolute inset-x-6 top-[530px] z-[3] text-center md:inset-x-0 md:top-[750px] md:px-6">
          <h1 className="text-[34px] font-black leading-[1.25] tracking-[-0.04em] md:text-[64px] md:leading-[1.15] md:tracking-[-0.045em]">
            두 본능 중 무엇이<br className="md:hidden" /> 당신을 움직이나요
          </h1>
          <div className="mt-6 flex flex-col items-center gap-3 md:mt-7 md:flex-row md:justify-center md:gap-3.5">
            <Link href="/test" className={`${CTA} min-h-14 w-full text-[17px] md:w-auto md:px-8`}>검사 시작하기</Link>
            <div>
              <p className="text-[13px] text-[#8A8D98] md:text-sm">20문항, 약 3분, 가입 없이</p>
              <ParticipantCount />
            </div>
          </div>
        </div>
      </section>

      {/* 실제 문항이 흐르는 띠 */}
      <div aria-hidden className="overflow-hidden border-y border-white/10 py-4 md:py-[22px]">
        <div className="landing-ticker flex w-max gap-9 whitespace-nowrap text-[15px] font-light text-[#C9CBD3] md:gap-14 md:text-xl">
          {[...questions, ...questions].map((q, i) => (
            <span key={i} className="inline-flex items-center gap-3.5">
              <span className={`size-2 rounded-full ${q.axis === "survival" ? "bg-[#6E86F0]" : "bg-[#FF5A4C]"}`} />
              {q.text}
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto flex max-w-[1328px] flex-wrap items-end gap-6 px-6 pb-12 pt-[72px] md:gap-12 md:px-12 md:pb-[120px] md:pt-40">
        <h2 className="flex-[1_1_640px] text-[64px] font-extralight leading-[1.02] tracking-[-0.07em] md:text-[clamp(96px,10.5vw,150px)] md:leading-none">
          살아남거나<br />
          <span className="text-[#FF5A4C]">남기거나</span><br />
          <span className="text-[#7E828E]">둘 다</span>
        </h2>
        <p className="flex-[0_1_340px] text-[15px] leading-[1.8] text-[#A3A6B1] md:text-[17px]">
          생존 쪽 두 유형, 번식 쪽 두 유형, 그리고 그 사이의 두 유형. 당신의 결과는 이 여섯 가지 중 하나예요.
        </p>
      </section>

      <section id="types" className="grid grid-cols-2 gap-0.5 md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
        {TYPES.map(([key, name]) => (
          <figure key={key} className="relative m-0">
            <img src={`/img/type/${key}.webp`} alt="" loading="lazy" className="block aspect-[3/4] w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-[#06070B]/75 px-3.5 pb-3 pt-7 text-base font-bold md:px-5 md:pb-[18px] md:pt-10 md:text-xl">
              {name}
            </figcaption>
          </figure>
        ))}
      </section>

      {/* 결과 화면 미리보기 */}
      <section id="result" className="mx-auto max-w-[1200px] px-4 pb-20 pt-24 md:px-6 md:pb-[120px] md:pt-40">
        <h2 className="mb-10 text-center text-2xl font-bold leading-[1.3] tracking-[-0.03em] md:mb-14 md:text-[44px]">
          답하면, 한 장의 결과가 나와요<br />
          <span className="text-[#7E828E]">점수, 등급, 다른 시대의 나까지</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-6 rounded-3xl border border-[#262833] bg-gradient-to-b from-[#12131A] to-[#0A0B10] p-4 shadow-[0_0_160px_rgba(58,85,201,.18)] md:gap-10 md:p-14">
          <div className="flex-[0_1_360px] overflow-hidden rounded-2xl bg-[#F5F0E8] text-[#1E2235]">
            <img src="/img/type/half.webp" alt="" loading="lazy" className="block aspect-[4/3] w-full object-cover object-bottom" />
            <div className="flex flex-col gap-3 px-6 pb-6 pt-5">
              <div className="text-[26px] font-black text-[#C2410C]">반반형 남</div>
              <div className="flex h-[26px] overflow-hidden rounded-full text-xs font-bold text-white">
                <div className="flex w-[46%] items-center justify-center bg-[#3D4D7A]">46%</div>
                <div className="flex flex-1 items-center justify-center bg-[#E4271A]">54%</div>
              </div>
              <div className="rounded-[10px] bg-[#2C2C35] p-3.5 text-center text-[#F5F0E8]">
                <span className="text-3xl font-black">SS</span> <span className="text-sm text-[#B4B7C2]">진화 적합도 76점</span>
              </div>
            </div>
          </div>
          <div className="grid max-w-[520px] flex-[1_1_420px] grid-cols-2 content-center gap-3">
            {ERAS.map(([key, name]) => (
              <figure key={key} className="m-0 overflow-hidden rounded-[14px] border border-[#262833] bg-[#0E0F15]">
                <img src={`/img/era/${key}.webp`} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover" />
                <figcaption className="px-3.5 py-3 text-sm text-[#C9CBD3]">{name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-6 pb-24 pt-20 text-center md:pb-[180px] md:pt-[140px]">
        <div aria-hidden className="absolute left-1/2 top-1/2 h-[300px] w-[900px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_30%_50%,rgba(58,85,201,.45),transparent_60%),radial-gradient(ellipse_at_70%_50%,rgba(255,42,27,.4),transparent_60%)] blur-[40px]" />
        <p className="relative text-[40px] font-black leading-[1.15] tracking-[-0.05em] md:text-[96px] md:leading-[1.05] md:tracking-[-0.06em]">
          당신은<br className="md:hidden" /> 어느 쪽인가요
        </p>
        <Link href="/test" className={`${CTA} relative mt-7 min-h-14 w-full text-[17px] md:mt-10 md:min-h-[60px] md:w-auto md:px-9 md:text-lg`}>검사 시작하기</Link>
      </section>
    </div>
  );
}
