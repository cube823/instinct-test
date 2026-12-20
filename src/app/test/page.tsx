"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";

const SECONDS_PER_QUESTION = 9; // ponytail: 실측 평균 아님, 문항당 어림값
const SURVIVAL_COUNT = questions.filter((q) => q.axis === "survival").length;

const OPTION =
  "rounded-lg font-semibold text-[#141A2A] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2F4AA8]";
const OFF = "border border-[#CDD2DC] bg-white hover:border-[#2F4AA8]";

export default function TestPage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const q = questions[index];
  const picked = answers[q.id];
  const isLast = index === questions.length - 1;
  const remainSec = (questions.length - index) * SECONDS_PER_QUESTION;
  const remain = remainSec < 60 ? "1분 미만" : `약 ${Math.round(remainSec / 60)}분`;

  const pick = (value: number) => setAnswers({ ...answers, [q.id]: value });

  const next = () => {
    if (picked === undefined) return;
    if (isLast) {
      sessionStorage.setItem("instinct-test-answers", JSON.stringify(answers));
      router.push("/result");
    } else {
      setIndex(index + 1);
    }
  };

  const prev = () => index > 0 && setIndex(index - 1);

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#141A2A]">
      <header className="border-b border-[#E1E4EA] bg-white">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-6 px-5 pt-3.5 md:px-8 md:pt-[18px]">
          <div className="flex items-baseline gap-4">
            <span className="text-base font-semibold md:text-[17px]">본능 검사</span>
            <span className="hidden text-sm text-[#5B6478] md:inline">생존·번식 성향 {questions.length}문항</span>
          </div>
          <Link href="/" className="py-2.5 text-[13px] text-[#1F2A44] underline md:text-sm">
            <span className="md:hidden">그만두기</span>
            <span className="hidden md:inline">검사 그만두기</span>
          </Link>
        </div>
        <div className="mx-auto max-w-[1120px] px-5 pb-3.5 md:px-8 md:pb-[18px]">
          <div
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={questions.length}
            aria-valuenow={index + 1}
            aria-label={`${questions.length}문항 중 ${index + 1}번째`}
            className="mt-1.5 grid gap-[3px] md:mt-0 md:gap-1"
            style={{ gridTemplateColumns: `repeat(${questions.length}, minmax(0, 1fr))` }}
          >
            {questions.map((item, i) => (
              <div
                key={item.id}
                className={`h-[5px] rounded-full md:h-1.5 ${
                  i < index ? "bg-[#2F4AA8]" : i === index ? "bg-[#8FA2E0]" : "bg-[#E1E4EA]"
                }`}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-[#5B6478] md:mt-2.5 md:text-[13px]">
            <span>문항 {index + 1} / {questions.length}</span>
            <span>남은 시간 {remain}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1120px] flex-wrap gap-10 px-5 pb-32 pt-7 md:px-8 md:pb-20 md:pt-14">
        <section className="flex min-w-0 flex-[1_1_560px] flex-col gap-7 md:gap-9 md:rounded-xl md:border md:border-[#E1E4EA] md:bg-white md:px-11 md:py-10">
          <div className="flex flex-col gap-2.5 md:gap-3.5">
            <div className="text-[13px] font-semibold text-[#2F4AA8] md:text-sm">문항 {index + 1}</div>
            <h1 className="text-2xl font-semibold leading-normal md:text-[30px] md:tracking-[-0.01em]">{q.text}</h1>
          </div>

          <fieldset>
            <legend className="mb-2.5 text-sm font-medium md:mb-3 md:text-[15px]">
              {q.type === "yesno" ? "나에게 해당하나요?" : "얼마나 그런가요?"}
            </legend>
            {q.type === "yesno" ? (
              <div className="grid grid-cols-2 gap-2.5 md:gap-3">
                {[
                  ["YES", 5],
                  ["NO", 1],
                ].map(([label, value]) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={picked === value}
                    onClick={() => pick(value as number)}
                    className={`${OPTION} min-h-14 text-base ${picked === value ? "border-2 border-[#2F4AA8] bg-[#EEF2FC]" : OFF}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-5 gap-1.5 md:gap-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={picked === value}
                      aria-label={`${value}점`}
                      onClick={() => pick(value)}
                      className={`${OPTION} min-h-14 text-[17px] md:min-h-16 md:text-lg ${
                        picked === value ? "border-2 border-[#2F4AA8] bg-[#2F4AA8] text-white" : OFF
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-xs text-[#5B6478] md:mt-2.5 md:text-[13px]">
                  <span>전혀 아니다</span>
                  <span>매우 그렇다</span>
                </div>
              </>
            )}
          </fieldset>

          <p className="text-[13px] leading-[1.7] text-[#5B6478] md:hidden">
            처음 떠오른 대로, 지금의 나를 기준으로 답해요. 정답은 없어요.
          </p>

          {/* 모바일: 화면 아래 고정 / PC: 카드 안 */}
          <nav className="fixed inset-x-0 bottom-0 flex gap-2.5 border-t border-[#E1E4EA] bg-white px-5 pb-6 pt-3 md:static md:items-center md:justify-between md:border-t md:bg-transparent md:px-0 md:pb-0 md:pt-6">
            <button
              type="button"
              onClick={prev}
              disabled={index === 0}
              className="min-h-[52px] rounded-lg border border-[#CDD2DC] px-[18px] text-[15px] text-[#1F2A44] disabled:opacity-40 md:border-0 md:px-0 md:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2F4AA8]"
            >
              <span className="md:hidden">이전</span>
              <span className="hidden md:inline">이전 문항</span>
            </button>
            <button
              type="button"
              onClick={next}
              disabled={picked === undefined}
              className="min-h-[52px] flex-1 rounded-lg bg-[#1F2A44] text-base font-semibold text-white disabled:bg-[#B9C0CE] md:flex-none md:px-8 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2F4AA8]"
            >
              {isLast ? "결과 보기" : "다음 문항"}
            </button>
          </nav>
        </section>

        <aside className="hidden min-w-0 flex-[0_1_300px] flex-col gap-5 md:flex">
          <div className="rounded-xl border border-[#E1E4EA] bg-white p-6">
            <h2 className="mb-3.5 text-base font-semibold">응답 안내</h2>
            <ul className="list-disc pl-[18px] text-sm leading-[1.8] text-[#3A4358]">
              <li>오래 고민하지 말고 처음 떠오른 대로 답해요</li>
              <li>바라는 모습이 아니라 지금의 나를 기준으로 해요</li>
              <li>정답이나 좋은 유형은 없어요</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[#E1E4EA] bg-white p-6">
            <h2 className="mb-3.5 text-base font-semibold">측정 영역</h2>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between">
                <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-[#2F4AA8]" />생존 본능</span>
                <span className="text-[#5B6478]">{SURVIVAL_COUNT}문항</span>
              </div>
              <div className="flex justify-between">
                <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-[#C8321F]" />번식 본능</span>
                <span className="text-[#5B6478]">{questions.length - SURVIVAL_COUNT}문항</span>
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-[1.7] text-[#5B6478]">
              두 영역 문항이 섞여 나와요. 결과는 이름 없이 저장돼요.
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}
