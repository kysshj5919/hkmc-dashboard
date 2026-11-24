import { ClipboardCheck } from "lucide-react";
import { INSIGHTS, QUESTIONS } from "@/data/content";
import { PageHead, Panel, SrcLinks } from "@/components/bits";
import { G } from "@/components/glossary";

export default function InsightsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-24">
      <PageHead title="시사점" lead="시트커버, 선바이저, 헤드라이닝, 커스터마이징 제품을 만드는 협력사 입장에서 이번 달 조사 내용을 다시 읽었습니다. 본문은 출처가 있는 사실이고, 점검 항목은 그 사실에서 끌어낸 해석입니다." />
      <ol className="grid gap-3 md:grid-cols-2" data-testid="list-insights">
        {INSIGHTS.map((it) => (
          <li key={it.n} className="flex flex-col rounded-lg border border-card-border bg-card p-4" data-testid={`card-insight-${it.n}`}>
            <div className="flex items-start gap-3">
              <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-[13px] font-semibold text-primary-foreground">{it.n}</span>
              <h2 className="text-[15px] font-semibold leading-snug">{it.title}</h2>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed">
              <G>{it.body}</G>
            </p>
            <div className="mt-1">
              <SrcLinks src={it.src} />
            </div>
            <p className="mt-auto flex items-start gap-2 rounded-md px-2.5 py-2 text-[13px] leading-relaxed" style={{ background: "var(--warn-bg)", marginTop: 12 }}>
              <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--warn)" }} aria-hidden />
              <span>
                <span className="font-semibold">점검 </span>
                {it.check}
              </span>
            </p>
          </li>
        ))}
      </ol>

      <Panel title="대시보드를 더 정확하게 만들려면" desc="아래 내용을 알려 주시면 납품 경로와 공장별 품목을 지도에 반영할 수 있습니다." className="mt-4">
        <ol className="list-decimal space-y-1.5 pl-5 text-[13px] leading-relaxed" data-testid="list-questions">
          {QUESTIONS.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </Panel>
    </div>
  );
}
