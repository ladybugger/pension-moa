# 펜션모아 (PensionMoa)

한국관광공사(세이프스테이 · 한국관광 품질인증)에서 소개된 **특별한 펜션**을 큐레이션해 보여주는 웹사이트.

여행자들이 진짜 기억에 남는 숙소(독채·프라이빗풀·한옥·오션뷰 등)를 쉽게 찾을 수 있도록 설계되었습니다.

## 핵심 특징 (Plan 기반)
- KTO 우선 데이터: 세이프스테이, 한국관광 품질인증(KQ), TourAPI 스타일 큐레이션
- 강력한 필터: 지역 + 11개 특별 태그(독채, 프라이빗풀, 오션뷰, 한옥 등) + 가격 + 검색
- 그리드 + 지도 (Leaflet) 하이브리드 탐색
- 예쁜 카드 + 상세 모달 (KTO 인증 배지, 갤러리, 편의시설)
- 완전 한국어 UI, 반응형, 즉시 사용 가능

## 실행 방법

```bash
cd /Users/admini/pension-moa
npm install
npm run dev
```

브라우저에서 http://localhost:3000 열기.

## 데이터 출처 및 확장 방법 (중요)
- 현재 데이터는 **공개 웹 정보**와 연구 기반으로 수동 큐레이션 (하유저택, 한옥스테이 연, 세이프스테이 소개 숙소 등 포함).
- 실제 운영 시:
  1. https://korean.visitkorea.or.kr/other/kq_list.do 에서 KQ 인증 목록 직접 확인
  2. https://safestay.visitkorea.or.kr/ 에서 세이프스테이 인증/소개 펜션 확인
  3. 한국관광공사 TourAPI (api.visitkorea.or.kr) 신청 후 `contentTypeId=32` (숙박) 데이터 연동
- `lib/pensions.ts` 에 새 항목 추가 시 `specialTags`와 `certifications` 필드를 정확히 채워주세요.
- 이미지는 현재 Unsplash 공개 이미지 사용 중. 실제로는 TourAPI `firstimage` / `detailImage` 를 우선 사용하세요.

## 기술 스택
- Next.js 15 (App Router) + TypeScript + Tailwind
- Leaflet + react-leaflet (지도)
- Framer Motion + Sonner (모달/토스트)
- 순수 클라이언트 필터링 (작은 데이터셋 기준 즉시 반응)

## 향후 계획 (plan.md 참조)
- TourAPI 실시간 연동 (서버 프록시)
- URL 공유 가능한 필터 상태
- 더 많은 KTO 공식 예시 추가
- Kakao 지도 대체 옵션 (한국 사용자 UX)

## Plan 문서
이 프로젝트는 Grok Build Plan Mode에서 작성된 `plan.md`를 기반으로 구현되었습니다.

---

**데모 목적**으로 제작. 실제 예약은 각 업소에 직접 문의하세요.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
