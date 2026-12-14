# 전소현 · Developer & Notes

Next.js App Router와 TypeScript로 만든 이력서·포트폴리오·블로그입니다. 정적 내보내기로 GitHub Pages에 배포하며 운영 서버가 필요하지 않습니다.

## 실행

Node.js 22 이상을 권장합니다.

```sh
npm install
npm run dev
```

개발 서버: http://localhost:3000

```sh
npm run build
npm run check
```

빌드 결과는 `out/`에 생성됩니다. 정적 내보내기 프로젝트이므로 `next start` 대신 정적 파일 서버로 `out/`을 확인합니다.

## 콘텐츠 수정

- `src/data/content.ts`: 이름, 소개 문구, 홈의 가치·소개·EXPLORE 항목, 블로그 글. 새 글을 추가하면 상세 페이지도 자동 생성됩니다.
  - `profile.email`, `profile.github`를 채우면 홈 CONTACT의 CHANNELS와 하단 아이콘에 자동으로 나타납니다.
  - 글의 `date`는 `YYYY-MM-DD` 형식이며 최신순으로 정렬됩니다. `tags`, 선택 항목 `cover`(이미지 경로)를 지원합니다.
- `src/app/resume/page.tsx`: 이력서(경력, 기술 역량, 학력 및 활동).
- `src/app/career/page.tsx`: 경력기술서(회사별 담당 업무와 성과).
- `src/app/portfolio/page.tsx`: 포트폴리오의 경력 탭.
- `src/app/portfolio/personal/page.tsx`: 포트폴리오의 개인 탭.
- `src/app/globals.css`: 디자인 토큰(색상·타입 스케일·라이트/다크), 레이아웃, 반응형 스타일. 색은 파일 상단의 `--brand-*` 변수에서 바꿉니다.

이력서·경력기술서·포트폴리오의 내용은 임시 예시이며 블로그 두 편도 예시로 표시되어 있습니다. 프로필 사진 대신 이니셜 그래픽을 사용합니다. 글 수정 후 다시 빌드해야 변경 사항이 반영됩니다. 현재 글은 TypeScript 데이터로 관리하며 MDX는 설치하지 않았습니다.

## GitHub Pages 배포

1. GitHub 저장소에 코드를 올리고 기본 브랜치를 `main`으로 설정합니다.
2. 저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 선택합니다.
3. `main` 브랜치에 push하거나 Actions에서 **Deploy to GitHub Pages**를 수동 실행합니다.

워크플로가 저장소의 Pages 경로를 자동으로 적용합니다. `username.github.io` 저장소는 루트 주소, 일반 저장소는 `/저장소명` 경로를 사용합니다. 수동 빌드 시에는 `NEXT_PUBLIC_BASE_PATH`에 필요한 경로를 지정합니다.

글꼴은 `fonts/` 폴더의 Paperlogy 9개 굵기를 로컬에서 빌드에 포함합니다. 외부 글꼴 서비스에 의존하지 않습니다.
