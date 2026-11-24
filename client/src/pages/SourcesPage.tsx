import { ExternalLink } from "lucide-react";
import { AS_OF, MISMATCH, UNKNOWN, UNPINNED } from "@/data/content";
import { SOURCES, SOURCE_GROUPS } from "@/lib/sources";
import { PageHead, Panel, SrcLinks } from "@/components/bits";

const RULES = [
  `조사 기준일은 ${AS_OF}이며, 2023-11-24 이후에 나온 자료만 썼습니다.`,
  "KOTRA 해외시장뉴스를 먼저 찾고, 회사 공시와 공식 발표, 정부·공공기관 통계로 보완했습니다.",
  "블로그, 유튜브, SNS, 위키, 언론 기사는 근거로 쓰지 않았습니다.",
  "게시일이 없는 회사 공식 현행 페이지(거점 주소 안내 등)는 확인한 날짜를 적고 썼습니다.",
  "확인하지 못한 값은 추정하지 않고 '미확인'으로 적었습니다.",
  "'해석' 표시가 붙은 문장은 자료에 적힌 사실이 아니라 사실을 바탕으로 한 판단입니다.",
];
const MAP_NOTES = [
  "미국 핀은 도시 단위의 대략적인 위치입니다. 공장 정문 좌표가 아닙니다.",
  "미국 외 공장은 수도 위치에 국가 단위 핀을 두었습니다. 슬로바키아와 멕시코만 공시된 도시에 두었습니다.",
  "미국 외 본부·연구개발 거점은 도시 단위 핀으로 표시했습니다. 주소는 현대차 공식 사이트의 글로벌 네트워크 안내(게시일 없는 현행 페이지, 2026-11-24 확인)와 사업보고서를 따랐습니다.",
  "기아 해외 권역본부는 채용 사이트에 도시만 안내돼 있어 도시 중심에 표시했습니다. 기아 러시아(모스크바)는 현직 권역본부장을 사업보고서에서 확인하지 못해 뺐습니다.",
  "우리 회사 잭슨 공장은 조지아주 버츠 카운티 잭슨으로 가정했습니다. 다르면 알려 주세요.",
  "직선거리는 핀 좌표로 계산한 값이며 도로 거리나 운송 시간이 아닙니다.",
  "용어 도우미는 등록된 사전에서만 답합니다. 찾지 못한 단어 목록은 저장되지 않습니다.",
];

export default function SourcesPage() {
  const all = Object.values(SOURCES);
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-10">
      <PageHead title="출처와 유의사항" lead="이 대시보드의 모든 숫자는 아래 자료에서 가져왔습니다. 자료끼리 값이 다른 항목과 확인하지 못한 항목도 함께 적었습니다." />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="작성 기준">
          <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed">
            {RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Panel>
        <Panel title="지도와 도구에 대한 안내">
          <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed">
            {MAP_NOTES.map((r) => (
              <li key={r}>{r}</li>
            ))}
            {UNPINNED.map((u) => (
              <li key={u.name}>
                {u.name}: {u.note}
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="자료끼리 값이 다른 항목" className="mt-4">
        <div className="scroll-y overflow-x-auto">
          <table className="w-full min-w-[640px] text-[13px]" data-testid="table-mismatch">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="py-2 pr-3 font-medium">항목</th>
                <th className="px-2 py-2 font-medium">값 1</th>
                <th className="px-2 py-2 font-medium">값 2</th>
                <th className="px-2 py-2 font-medium">대시보드 처리</th>
              </tr>
            </thead>
            <tbody>
              {MISMATCH.map((m) => (
                <tr key={m.item} className="border-b border-border align-top">
                  <th className="py-2 pr-3 text-left font-semibold">
                    {m.item}
                    <SrcLinks src={m.src} className="mt-0.5 flex font-normal" />
                  </th>
                  <td className="num px-2 py-2">{m.a}</td>
                  <td className="num px-2 py-2">{m.b}</td>
                  <td className="px-2 py-2 text-muted-foreground">{m.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="확인하지 못한 항목" className="mt-4">
        <ul className="grid list-disc gap-x-8 gap-y-1.5 pl-5 text-[13px] leading-relaxed md:grid-cols-2" data-testid="list-unknown">
          {UNKNOWN.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </Panel>

      <Panel title={`출처 ${all.length}건`} desc="제목을 누르면 원문이 새 창에서 열립니다." className="mt-4">
        <div className="grid gap-x-8 gap-y-5 lg:grid-cols-3">
          {SOURCE_GROUPS.map((g) => {
            const items = all.filter((s) => s.group === g);
            return (
              <section key={g}>
                <h3 className="mb-1.5 text-[13px] font-semibold">
                  {g} <span className="num font-normal text-muted-foreground">{items.length}건</span>
                </h3>
                <ul className="space-y-1">
                  {items.map((s) => (
                    <li key={s.key}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" data-testid={`link-sourcelist-${s.key}`} className="group flex items-start gap-1.5 rounded py-1 text-[13px] leading-snug text-primary hover:underline">
                        <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden />
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
