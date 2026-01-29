# RushOrder - TODO

## 현재 마일스톤: v0.1.0 - 초기 설정

### Phase 1 (1-2주차): 초기 설정 + Gateway + User + Product Service

#### 초기 설정
- [x] 프로젝트 구조 생성
- [x] Gradle 멀티모듈 설정
- [x] Docker Compose (MySQL, Redis, Kafka)
- [x] GitHub 템플릿, CI/CD 설정
- [x] 문서화 체계 수립
- [ ] GitHub 저장소 생성 및 첫 커밋 푸시
- [ ] Spotless + Checkstyle 동작 확인
- [ ] CI/CD 파이프라인 동작 확인

#### Gateway Service
- [ ] Spring Cloud Gateway 프로젝트 설정
- [ ] 서비스별 라우팅 설정
- [ ] Redis Rate Limiting 구현
- [ ] CORS 설정

#### User Service
- [ ] 회원가입 API (POST /api/v1/users/signup)
- [ ] 로그인 API (POST /api/v1/users/login)
- [ ] JWT 토큰 발급/검증
- [ ] Spring Security 설정
- [ ] 비밀번호 BCrypt 해싱

#### Product Service
- [ ] 상품 CRUD API
- [ ] 플래시 세일 상품 등록
- [ ] 상품 목록 조회 (페이징)
- [ ] 상품 상세 조회

### Phase 2 (3-4주차): Queue + Order + Redis 분산락
- [ ] Queue Service - Redis Sorted Set 대기열
- [ ] Queue Service - SSE 실시간 순번 알림
- [ ] Order Service - 주문 생성 API
- [ ] Order Service - Redis 분산락으로 재고 차감
- [ ] Order Service - Kafka 주문 이벤트 발행

### Phase 3 (5-6주차): Kafka + Payment + Notification
- [ ] Kafka 토픽 설계 및 설정
- [ ] Payment Service - Kafka Consumer 결제 처리
- [ ] Notification Service - Kafka Consumer 알림 발송
- [ ] Notification Service - SSE 실시간 알림

### Phase 4 (7주차): React 프론트엔드
- [ ] 회원가입/로그인 페이지
- [ ] 상품 목록/상세 페이지
- [ ] 대기열 페이지 (실시간 순번)
- [ ] 주문/결제 페이지

### Phase 5 (8주차): Docker, CI/CD, AWS 배포
- [ ] 서비스별 Dockerfile 작성
- [ ] GitHub Actions CI/CD 파이프라인
- [ ] AWS 배포 (ECS, RDS, ElastiCache)

### Phase 6 (9주차): 모니터링, 부하테스트
- [ ] Prometheus + Grafana 설정
- [ ] k6 부하테스트 시나리오 작성
- [ ] 부하테스트 실행 및 결과 분석

### Phase 7 (10주차): 문서화, 포트폴리오 정리
- [ ] README 완성 (아키텍처 다이어그램, 성능 결과)
- [ ] API 문서 (Swagger/OpenAPI)
- [ ] 기술 블로그 글 작성

---

## 백로그
- 소셜 로그인 (OAuth2)
- 상품 검색 (Elasticsearch)
- 주문 취소/환불
- 관리자 대시보드
- 쿠폰/프로모션 시스템
