# HKMC 글로벌 거점 대시보드

현대차·기아(HKMC)의 글로벌 거점과 월별 조사국 사업환경을 3D 지구본 위에서 보는 실무자용 대시보드입니다. 매달 한 나라를 정해 상세 조사하며, 이번 호는 2026년 11월호(미국)입니다.

게시 주소: https://kysshj5919.github.io/hkmc-dashboard/

## 구성

- 지도: 3D 지구본에 거점 핀 표시, 핀을 누르면 상세 정보 표시
  - 세계 화면: 공장은 국가 단위 핀, 본부·연구개발 거점은 도시 단위 핀(확대하면 이름 표시)
  - 미국 화면: 주·카운티 단위로 공장, 본부, 연구개발 거점, 우리 회사 공장 표시
- 지분 구조, 거점 비교, 사업환경, 시사점, 출처·유의사항 탭
- 용어 도우미: 어려운 단어를 입력하거나 본문의 점선 밑줄 단어를 누르면 뜻 표시

## 자료 기준

- KOTRA 우선, 그다음 회사 공시·공식 자료, 정부 통계
- 블로그·유튜브·SNS·위키·언론 기사는 사용하지 않음
- 2023-11-24 이후 발행·갱신된 자료만 사용 (기준일 2026-11-24)
- 조사 보고서와 용어 사전은 `docs/`에 있습니다.

## 데이터 파일

| 파일 | 내용 |
|---|---|
| `client/src/data/content.ts` | 거점 핀, 지분, 비교, 사업환경, 시사점 |
| `client/src/data/sources.json` | 출처 목록 |
| `client/src/data/glossary.json` | 용어 사전 |
| `docs/hkmc-global-us-research.md` | 조사 보고서 |
| `docs/hkmc-glossary.csv` | 용어 사전(CSV) |

다음 달 조사국을 추가할 때는 `content.ts`의 핀과 `sources.json`의 출처를 보강하면 됩니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 정적 산출물: dist/public
```

## 게시

`npm run build`로 만든 `dist/public`의 내용을 `gh-pages` 브랜치에 올리면 GitHub Pages가 위 주소로 게시합니다.
