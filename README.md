# RushOrder

대규모 트래픽을 처리하는 한정 수량 플래시 세일 이커머스 플랫폼 (MSA)

[![CI/CD](https://github.com/<user>/rushorder/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/<user>/rushorder/actions/workflows/ci-cd.yml)

---

## 시스템 아키텍처

```mermaid
graph TB
    Client[React 프론트엔드] --> Gateway[API Gateway]
    Gateway --> |요청 제한| Redis[(Redis)]
    Gateway --> UserService[User Service]
    Gateway --> ProductService[Product Service]
    Gateway --> QueueService[Queue Service]
    Gateway --> OrderService[Order Service]

    QueueService --> |대기열 Sorted Set| Redis
    OrderService --> |분산락| Redis
    OrderService --> Kafka{Kafka}
    Kafka --> PaymentService[Payment Service]
    Kafka --> NotificationService[Notification Service]

    UserService --> MySQL[(MySQL)]
    ProductService --> MySQL
    OrderService --> MySQL
    PaymentService --> MySQL
```

## 핵심 시나리오

> **"오후 2시, 한정 100개 상품 플래시 세일 오픈"**

1. 5,000명 동시 접속 → API Gateway에서 요청 제한 (Rate Limiting)
2. 대기열 진입 → Redis Sorted Set으로 선착순 관리
3. 실시간 순번 확인 → SSE로 내 순번 알림
4. 내 차례 도달 → 주문 페이지 접근 허용
5. 주문 요청 → Redis 분산락으로 재고 차감 (동시성 제어)
6. 결제 처리 → Kafka 비동기 이벤트
7. 완료 알림 → Notification Service

## 핵심 기능

- **선착순 대기열** — Redis Sorted Set 기반, 수천 명 동시 접속 처리
- **실시간 순번 알림** — SSE(Server-Sent Events)로 대기 순번 실시간 전달
- **재고 동시성 제어** — Redis 분산락으로 동시 주문 시 재고 정합성 보장
- **비동기 이벤트 처리** — Kafka 기반 주문 → 결제 → 알림 파이프라인
- **요청 제한** — API Gateway 레벨 Rate Limiting
- **JWT 인증** — Spring Security 기반 인증/인가
- **모니터링** — Prometheus + Grafana 메트릭 수집 및 시각화

## 기술 스택

| 분류 | 기술 |
|------|------|
| 백엔드 | Java 21, Spring Boot 3.4.x, Spring Cloud Gateway |
| 데이터베이스 | MySQL 8.x, JPA/Hibernate |
| 캐시/분산락/대기열 | Redis 7.x |
| 메시징 | Apache Kafka |
| 테스트 | JUnit5, Testcontainers, k6 |
| 인프라 | Docker, GitHub Actions |
| 모니터링 | Prometheus, Grafana |
| 프론트엔드 | React |

## 시작하기

### 필수 환경
- Java 21+
- Docker & Docker Compose

### 빠른 시작
```bash
# 1. 저장소 클론
git clone https://github.com/<user>/rushorder.git
cd rushorder

# 2. 인프라 실행 (MySQL, Redis, Kafka)
docker compose -f docker/docker-compose.yml up -d

# 3. 빌드 및 실행
./gradlew build
./gradlew :rushorder-gateway:bootRun
```

## 프로젝트 구조

```
rushorder/
├── rushorder-gateway/        # API Gateway + 요청 제한
├── rushorder-user/           # 인증/인가 (JWT)
├── rushorder-product/        # 상품 관리
├── rushorder-queue/          # 선착순 대기열 (Redis Sorted Set, SSE)
├── rushorder-order/          # 주문 처리 (Redis 분산락)
├── rushorder-payment/        # 결제 처리 (Kafka Consumer)
├── rushorder-notification/   # 알림 (Kafka Consumer, SSE)
├── rushorder-common/         # 공통 DTO, 유틸리티
├── rushorder-frontend/       # React 프론트엔드
├── docker/                   # Docker Compose 설정
├── monitoring/               # Prometheus, Grafana 설정
└── load-tests/               # k6 부하테스트 스크립트
```

## API 문서

> Swagger UI 구축 후 업데이트 예정

## 테스트 전략

| 레벨 | 도구 | 대상 |
|------|------|------|
| 단위 테스트 | JUnit5 + Mockito | Service, Domain |
| 통합 테스트 | Testcontainers | Repository, API |
| 부하 테스트 | k6 | 플래시 세일 시나리오 |

## 성능 결과

> 부하테스트 완료 후 업데이트 예정

| 시나리오 | 동시 사용자 | 평균 응답 | P95 | RPS | 에러율 |
|----------|-----------|----------|-----|-----|--------|
| 상품 조회 | - | - | - | - | - |
| 플래시 세일 | - | - | - | - | - |

## 버전 이력

자세한 내용은 [CHANGELOG.md](CHANGELOG.md) 참고

## 기여 가이드

자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md) 참고

## 라이선스

이 프로젝트는 포트폴리오/학습 목적으로 제작되었습니다.
