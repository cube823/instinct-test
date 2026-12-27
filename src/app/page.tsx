import { Suspense } from "react";
import Link from "next/link";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { questions } from "@/data/questions";
import { ChallengeBanner, ParticipantCount } from "@/components/LandingClient";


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
    <div className={`min-h-screen [font-family:'Pretendard_Variable',Pretendard,sans-serif] overflow-hidden bg-[#06070B] text-[#EDEEF2] [word-break:keep-all]`}>
      <Suspense fallback={null}>
        <ChallengeBanner />
      </Suspense>

      {/* 첫 화면: 빛이 비치는 채운 글자 + 아치 액자 (채운 글자라 획 겹침이 안 보인다) */}
      <section className="relative h-[760px] overflow-hidden md:h-[980px]">
        <div aria-hidden className="absolute -right-40 -top-32 h-[900px] w-[640px] bg-[radial-gradient(ellipse_at_40%_40%,rgba(58,85,201,.55),transparent_55%),radial-gradient(ellipse_at_60%_70%,rgba(255,42,27,.5),transparent_55%)] blur-[50px] md:-right-[120px] md:-top-[200px] md:h-[1300px] md:w-[900px] md:blur-[60px]" />

        <header className="absolute inset-x-3 top-3 z-[5] flex items-center justify-between rounded-[14px] border border-white/12 bg-[#0A0B10]/55 py-1.5 pl-4 pr-1.5 md:inset-x-auto md:left-1/2 md:top-6 md:w-[min(1280px,calc(100%-48px))] md:-translate-x-1/2 md:rounded-[18px] md:py-2.5 md:pl-6 md:pr-3">
          <span className="text-[15px] font-black tracking-[-0.02em] md:text-[17px]">본능 테스트</span>
          <nav className="hidden gap-7 text-sm md:flex">
            <a href="#types" className="text-[#A3A6B1] hover:text-white">유형</a>
            <a href="#result" className="text-[#A3A6B1] hover:text-white">결과</a>
          </nav>
          <Link href="/test" className={`${CTA} min-h-11 rounded-[10px] px-4 text-sm md:rounded-xl md:px-5`}>검사 시작</Link>
        </header>

        <div aria-hidden className="absolute left-6 top-[88px] z-[2] text-[124px] font-black leading-[0.92] tracking-[-0.075em] md:left-16 md:top-[120px] md:text-[clamp(160px,16.7vw,240px)]">
          <div className="bg-[linear-gradient(100deg,#1B2350_0%,#3A55C9_35%,#9FB2FF_50%,#3A55C9_65%,#1B2350_100%)] bg-clip-text text-transparent">생존</div>
          <div className="bg-[linear-gradient(100deg,#4A0E09_0%,#FF2A1B_35%,#FFB3A8_50%,#FF2A1B_65%,#4A0E09_100%)] bg-clip-text text-transparent">번식</div>
        </div>

        <figure className="landing-reveal absolute right-5 top-[250px] z-[3] m-0 w-[170px] overflow-hidden rounded-[85px_85px_16px_16px] shadow-[0_0_0_1px_rgba(255,255,255,.15),0_30px_80px_rgba(255,42,27,.35),0_-16px_80px_rgba(58,85,201,.4)] md:right-[clamp(40px,8vw,120px)] md:top-[150px] md:w-[clamp(300px,29vw,420px)] md:rounded-[210px_210px_24px_24px] md:shadow-[0_0_0_1px_rgba(255,255,255,.15),0_40px_140px_rgba(255,42,27,.35),0_-20px_140px_rgba(58,85,201,.4)]">
          <img
            src="/img/hero-tall.webp"
            alt="남색 밧줄과 붉은 실이 꼬여 만든 DNA 이중나선"
            fetchPriority="high"
            className="block aspect-[2/3] w-full object-cover object-[center_35%] md:aspect-[7/10]"
          />
        </figure>

        <div className="absolute inset-x-6 top-[540px] z-[4] md:inset-x-auto md:bottom-24 md:left-[72px] md:top-auto md:max-w-[640px]">
          <h1 className="text-[34px] font-black leading-[1.25] tracking-[-0.04em] md:text-[52px] md:leading-[1.2]">
            두 본능 중 무엇이<br /> 당신을 움직이나요
          </h1>
          <div className="mt-6 flex flex-col gap-3 md:mt-7 md:flex-row md:items-center md:gap-6">
            <Link href="/test" className={`${CTA} min-h-14 w-full text-[17px] md:w-auto md:px-8`}>검사 시작하기</Link>
            <div className="text-center md:text-left">
              <p className="text-[13px] text-[#8A8D98] md:text-sm">20문항, 약 3분, 가입 없이</p>
              <ParticipantCount />
            </div>
          </div>
        </div>
      </section>

      {/* 실제 문항이 흐르는 두 가닥: 위는 생존(왼쪽으로), 아래는 번식(오른쪽으로) */}
      <div aria-hidden className="relative overflow-hidden border-y border-white/10 py-6 md:py-12">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent)]" />
        {(["survival", "reproduction"] as const).map((axis) => {
          const items = questions.filter((q) => q.axis === axis);
          const survival = axis === "survival";
          return (
            <div key={axis} className="overflow-hidden py-4 md:py-7">
              <div
                className={`${survival ? "landing-ticker" : "landing-ticker-rev"} flex w-max gap-10 whitespace-nowrap text-xl tracking-[-0.025em] md:gap-[72px] md:text-[34px] ${survival ? "text-[#AEB9F2]" : "text-[#FFB0A6]"}`}
              >
                {[...items, ...items].map((q, i) => (
                  <span key={i} className="inline-flex items-center gap-4 md:gap-5">
                    <span className={`size-2 rounded-full md:size-2.5 ${survival ? "bg-[#6E86F0]" : "bg-[#FF5A4C]"}`} />
                    {q.text}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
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
