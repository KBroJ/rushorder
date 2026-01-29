# RushOrder - 진행 로그

> 최신 항목이 위에 위치합니다.

---

## 2026-01-30 (목) - 프로젝트 초기화
### 작업 내용
- 프로젝트 디렉토리 구조 생성
- Git 저장소 초기화
- Gradle 멀티모듈 프로젝트 설정 (Spring Boot 3.4.x, Java 21)
- GitHub 템플릿 (PR, Issue) 설정
- 문서화 체계 수립 (PROJECT_CONTEXT, PROGRESS, TODO, TROUBLE_LOG, BLOG_IDEAS)
- Docker Compose 설정 (MySQL, Redis, Kafka)
- .gitignore, .editorconfig, CONTRIBUTING.md, SECURITY.md 생성
### 주요 결정
- Java 21 선택 (LTS, 최신 기능 활용)
- Gradle 멀티모듈 구조 채택 (서비스별 독립 빌드)
- Google Java Style + Spotless 자동 포맷팅
### 다음 세션에서 할 것
- [ ] GitHub 저장소 생성 및 첫 커밋 푸시
- [ ] Gateway Service 기본 구조 구현
- [ ] User Service JWT 인증 구현
