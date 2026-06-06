# DASH

## 로컬 설정

### 1. 사전 준비

PostgreSQL 실행 후 DB 생성:

```bash
createdb dashdb
```

### 2. 의존성 설치

```bash
pnpm install
```

### 3. DB 마이그레이션

```bash
pnpm db:migrate:reset
```

### 4. 개발 서버 실행

```bash
# 터미널 1
pnpm --filter server dev

# 터미널 2
pnpm --filter client dev
```

### 5. 접속

http://localhost:5173 — `test@dash.com` / `test12345678!`
