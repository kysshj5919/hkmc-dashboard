# HKMC 글로벌 거점 대시보드

현대차·기아(HKMC)의 글로벌 거점과 조사국 사업환경을 3D 지구본 위에서 보는 실무자용 대시보드입니다. 나라를 하나씩 정해 상세 조사해 덧붙이며, 현재 조사국은 미국과 인도입니다.

게시 주소: https://kysshj5919.github.io/hkmc-dashboard/

## 구성

- 지도: 3D 지구본에 거점 핀 표시, 핀을 누르면 상세 정보 표시
  - 세계 화면: 공장은 국가 단위 핀, 본부·연구개발 거점은 도시 단위 핀(확대하면 이름 표시)
  - 미국 화면: 주·카운티 단위로 공장, 본부, 연구개발 거점, (주)용산 공장 표시
  - 인도 화면: 주 단위로 공장, 본사 사무소, 연구개발 거점, (주)용산 거점(첸나이·푸네) 표시
- 지분 구조, 거점 비교, 사업환경, 시사점, 출처 탭. 각 탭의 세계/미국/인도 버튼으로 범위 전환
- 용어 도우미: 어려운 단어를 입력하거나 본문의 점선 밑줄 단어를 누르면 뜻 표시

## 자료 기준

- KOTRA 우선, 그다음 회사 공시·공식 자료, 정부 통계
- 블로그·유튜브·SNS·위키·언론 기사는 사용하지 않음
- 조사 기준일에서 3년 이내 발행·갱신된 자료만 사용 (기준일: 미국 2026-11-24, 인도 2026-12-28)
- 조사 보고서와 용어 사전은 `docs/`에 있습니다.

## 데이터 파일

| 파일 | 내용 |
|---|---|
| `client/src/data/content.ts` | 세계 공통 자료와 미국: 거점 핀, 지분, 비교, 사업환경, 시사점 |
| `client/src/data/india.ts` | 인도: 거점 핀, 주 단위 지표, 생산·판매, 임금, 사업환경, 시사점 |
| `client/src/data/geo.json` | 지도 경계(국가, 미국 주·카운티, 인도 주). `node scripts/geo.mjs`로 생성 |
| `client/src/data/sources.json` | 출처 목록 |
| `client/src/data/glossary.json` | 용어 사전 |
| `docs/hkmc-global-us-research.md` | 세계 공통·미국 조사 보고서 |
| `docs/hkmc-india-research.md` | 인도 조사 보고서 |
| `docs/hkmc-glossary.csv` | 용어 사전(CSV) |

조사국을 추가할 때는 `india.ts`와 같은 형식의 데이터 파일을 만들고, `lib/scope.tsx`의 조사국 목록, 지도 경계, `sources.json`의 출처를 보강하면 됩니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 정적 산출물: dist/public
```

## 게시

`npm run build`로 만든 `dist/public`의 내용을 `gh-pages` 브랜치에 올리면 GitHub Pages가 위 주소로 게시합니다.
