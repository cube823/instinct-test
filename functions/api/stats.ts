interface Env {
  DB: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const [countResult, distributionResult, pairResult, seasonResult] = await Promise.all([
      context.env.DB.prepare("SELECT COUNT(*) as total FROM results").first(),
      context.env.DB.prepare(
        "SELECT result_type, COUNT(*) as count FROM results GROUP BY result_type"
      ).all(),
      // 적합도 백분위용. 점수 조합은 최대 41x41이라 그대로 내려보내고 계산은 클라이언트 getFitness가 한다.
      context.env.DB.prepare(
        "SELECT survival_score as s, reproduction_score as r, COUNT(*) as c FROM results GROUP BY s, r"
      ).all(),
      // 진영전 시즌 = 이번 달(KST). created_at은 UTC 'YYYY-MM-DD HH:MM:SS' 문자열이라 그대로 비교된다.
      context.env.DB.prepare(
        "SELECT dominant_axis as a, gender as g, COUNT(*) as c FROM results WHERE created_at >= datetime('now', '+9 hours', 'start of month', '-9 hours') GROUP BY a, g"
      ).all(),
    ]);

    const total = (countResult?.total as number) || 0;
    const distribution: Record<string, number> = {};

    if (distributionResult.results) {
      for (const row of distributionResult.results) {
        distribution[row.result_type as string] = row.count as number;
      }
    }

    return Response.json(
      {
        total,
        distribution,
        scorePairs: (pairResult.results ?? []).map((row) => [row.s, row.r, row.c]),
        season: (seasonResult.results ?? []).map((row) => [row.a, row.g, row.c]),
      },
      {
        headers: {
          "Cache-Control": "public, max-age=60",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching stats:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
};
