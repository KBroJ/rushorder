# 보안 정책

## 지원 버전

| 버전 | 지원 여부 |
|------|----------|
| 1.x.x | :white_check_mark: |
| < 1.0 | :x: |

## 취약점 보고

보안 취약점을 발견하셨다면:

1. **공개 이슈로 등록하지 마세요**
2. 이메일로 보고해주세요: [보안 이메일 주소]
3. 48시간 내 초기 응답을 드리겠습니다

### 보고 시 포함할 정보
- 취약점 유형 (XSS, SQL Injection 등)
- 영향받는 컴포넌트
- 재현 단계
- 가능하다면 수정 제안

## 보안 조치

### 인증/인가
- JWT 기반 인증 (만료: 30분)
- BCrypt 비밀번호 해싱
- 역할 기반 접근 제어 (RBAC)

### 데이터 보호
- HTTPS 전용 (프로덕션)
- 민감 정보 환경변수 관리
- SQL Injection 방지 (JPA Parameterized Query)
- XSS 방지 (입력값 검증)

### 의존성 관리
- Dependabot 주간 업데이트
- OWASP Dependency-Check (CI)

### 비밀 관리
- `.gitignore`에 민감 파일 등록
- `application-local.properties.example` 제공
- 프로덕션 비밀은 환경변수 또는 AWS Secrets Manager
