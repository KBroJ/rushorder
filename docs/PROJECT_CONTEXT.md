# RushOrder - 프로젝트 컨텍스트

## 프로젝트 개요
- **이름**: RushOrder (러시오더)
- **설명**: 대규모 트래픽을 처리하는 한정 수량 플래시 세일 이커머스 플랫폼
- **목표**: MSA 기반 고동시성 처리 경험 확보 (포트폴리오/면접용)

## 핵심 시나리오
> "오후 2시, 한정 100개 상품 플래시 세일 오픈"
> 5000명 동시 접속 → Rate Limiting → 대기열 → 실시간 순번 → 주문 → 결제 → 알림

## 아키텍처
```
[React Frontend]
       │
       ▼
[API Gateway] ─── Rate Limiting (Redis)
       │
       ├──→ [User Service] ─── JWT 인증
       ├──→ [Product Service] ─── 상품 관리
       ├──→ [Queue Service] ─── Redis Sorted Set (대기열) + SSE
       ├──→ [Order Service] ─── Redis 분산락 (재고 동시성)
       │
       └──→ [Kafka] ──→ [Payment Service]
                   └──→ [Notification Service]
```

## 기술 스택

| 카테고리 | 기술 | 버전 |
|----------|------|------|
| Language | Java | 21 |
| Framework | Spring Boot | 3.4.x |
| Gateway | Spring Cloud Gateway | - |
| Database | MySQL | 8.x |
| ORM | JPA/Hibernate | - |
| Cache | Redis | 7.x |
| Messaging | Apache Kafka | - |
| Testing | JUnit5, Testcontainers, k6 | - |
| DevOps | Docker, GitHub Actions | - |
| Monitoring | Prometheus, Grafana | - |
| Frontend | React | - |

## 모듈 구조

| 모듈 | 역할 | 포트 |
|------|------|------|
| rushorder-gateway | API Gateway, Rate Limiting | 8080 |
| rushorder-user | 인증/인가 (JWT) | 8081 |
| rushorder-product | 상품 CRUD | 8082 |
| rushorder-queue | 선착순 대기열 (Redis Sorted Set, SSE) | 8083 |
| rushorder-order | 주문 처리 (Redis 분산락) | 8084 |
| rushorder-payment | 결제 처리 (Kafka Consumer) | 8085 |
| rushorder-notification | 알림 (Kafka Consumer, SSE) | 8086 |
| rushorder-common | 공통 DTO, 유틸리티 | - |

## 코딩 컨벤션
- **코드 스타일**: Google Java Style (Spotless 자동 포맷)
- **커밋**: Conventional Commits (`feat(order): 주문 생성 API 구현`)
- **브랜치**: GitHub Flow (`feature/#12-order-payment-api`)
- **버전**: Semantic Versioning

## 인프라
- **로컬**: Docker Compose (MySQL, Redis, Kafka)
- **CI/CD**: GitHub Actions
- **클라우드**: AWS (ECS, RDS, ElastiCache) 또는 Oracle Cloud Free Tier

## 문서 체계
- `docs/PROJECT_CONTEXT.md` - 이 파일 (프로젝트 전체 맥락)
- `docs/PROGRESS.md` - 시간순 진행 로그
- `docs/TODO.md` - 현재 마일스톤, 태스크
- `docs/TROUBLE_LOG.md` - 문제/해결 기록
- `docs/BLOG_IDEAS.md` - 기술 블로그 소재
- `docs/decisions/` - ADR (Architecture Decision Records)
