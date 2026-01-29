# RushOrder 기여 가이드

## 개발 환경 설정

### 필수 요구사항
- Java 21+
- Docker & Docker Compose
- Git

### 로컬 설정
1. 저장소 클론
   ```bash
   git clone https://github.com/<user>/rushorder.git
   cd rushorder
   ```
2. 인프라 실행
   ```bash
   docker compose -f docker/docker-compose.yml up -d
   ```
3. 빌드
   ```bash
   ./gradlew build
   ```

## Git 워크플로우

### 브랜치 전략: GitHub Flow
- `main` 브랜치는 항상 배포 가능한 상태 유지
- 모든 작업은 `main`에서 분기하여 PR로 머지

### 브랜치 네이밍
```
<type>/<이슈번호>-<설명>
```
- `feature/#12-order-payment-api`
- `bugfix/#25-cart-quantity-validation`
- `docs/#5-api-documentation`
- `chore/#8-docker-compose-setup`
- `test/#22-order-integration-test`
- `refactor/#18-order-service-cleanup`

### 커밋 메시지 (Conventional Commits)
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Type**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`

**Scope**: 서비스명 (`order`, `payment`, `product`, `user`, `gateway`, `queue`, `notification`) 또는 인프라 (`docker`, `k8s`, `config`)

**예시**:
```
feat(order): 주문 생성 API 구현

POST /api/v1/orders 엔드포인트 추가.
재고 확인 후 주문 생성, Redis 분산락 적용.

Closes #12
```

### PR 프로세스
1. GitHub Issue 생성
2. 브랜치 생성 (`feature/#12-order-payment-api`)
3. 구현 및 테스트
4. PR 생성 (템플릿 사용)
5. 셀프 리뷰 (Files Changed 탭에서 코멘트)
6. Squash Merge → `main`

## 코드 스타일
- Google Java Style (Spotless 자동 포맷)
- `./gradlew spotlessApply` 로 포맷팅 적용
