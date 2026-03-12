# OTDJ (OTOGE DOJO)

리듬게임 악곡/보면 목표 관리 앱. 사용자가 투두리스트로 실력 목표를 관리하고, 고수들이 만든 과제 목록을 공유받아 수행하는 서비스.

## 프로젝트 구조

pnpm 모노레포 (`pnpm-workspace.yaml`):

- `frontend/` — `@otogedojo/frontend` (Vite + React 19 + TypeScript)
- `backend/` — `@otogedojo/backend` (NestJS + TypeScript)
- `devops/` — 인프라/배포 관련

## 기술 스택

### Frontend
- Vite 7, React 19, TypeScript
- shadcn/ui (Base UI 기반), Lucide icons
- Tailwind CSS 4
- (예정) Tanstack Query, Zustand

### Backend
- NestJS 11, TypeScript
- Jest (테스트), Prettier (포맷팅)

## 스크립트

```bash
# 루트
pnpm dev              # frontend + backend 동시 실행
pnpm dev:frontend     # frontend만 실행
pnpm dev:backend      # backend만 실행
pnpm build            # 전체 빌드
pnpm lint             # 전체 린트
pnpm test             # 전체 테스트

# Frontend
pnpm --filter @otogedojo/frontend dev
pnpm --filter @otogedojo/frontend build   # tsc -b && vite build
pnpm --filter @otogedojo/frontend lint    # eslint

# Backend
pnpm --filter @otogedojo/backend start:dev    # nest start --watch
pnpm --filter @otogedojo/backend build        # nest build
pnpm --filter @otogedojo/backend test         # jest
pnpm --filter @otogedojo/backend test:e2e     # jest --config ./test/jest-e2e.json
pnpm --filter @otogedojo/backend lint         # eslint --fix
pnpm --filter @otogedojo/backend format       # prettier
```

## 핵심 기능

- **나의 챌린지**: 악곡/보면 검색 자동완성, 점수/램프/랭크/클리어 등 목표 설정 (개인 투두)
- **공개 챌린지**: 유저간 챌린지 목록 공유 (프리셋)
- **지원 게임**: maimai, SDVX 등

## 도메인 용어

- **악곡(Song)**: 리듬게임의 음악
- **보면(Chart)**: 악곡의 특정 난이도 패턴
- **램프(Lamp)**: 클리어 상태 (풀콤보, 하드클리어 등)
- **랭크(Rank)**: 점수 기반 등급 (S, AAA 등)
- **챌린지(Challenge)**: 목표 달성을 위한 과제 항목

## 작업 규칙

- 한국어로 소통
- 코드와 커밋 메시지는 영어
