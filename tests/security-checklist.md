# Security Testing Checklist

This checklist defines standard security validation steps to be performed before deployment to production.

## 1. Authentication & Session Management
- [ ] Multi-Factor Authentication is enforced for administrative/critical functions.
- [ ] Session tokens are configured with `Secure`, `HttpOnly`, and `SameSite=Strict` attributes.
- [ ] Maximum session lifetime is configured (e.g. timeout after 15 minutes of inactivity).
- [ ] Rate limits are applied on auth routes (login, password reset, register).

## 2. Authorization & Access Control
- [ ] Access controls fail securely by default (unregistered routes return 403/404).
- [ ] Every API endpoint validates authorization rights on the server (never rely on client UI constraints).
- [ ] Resource access checks query both the identifier and user context (to prevent BOLA/IDOR).
- [ ] Privilege checks exist for administrative APIs (to prevent Broken Function Level Authorization).

## 3. Cryptography & Sensitive Data
- [ ] Sensitive data is encrypted in transit using TLS 1.3 / HTTPS.
- [ ] Cryptographic keys are stored in a secure secret manager (never hardcoded in source code).
- [ ] High-entropy passwords hashing is performed using Argon2id or bcrypt (salt rounds >= 12).
- [ ] Sensitive logs are scrubbed of credentials, API tokens, and PII.

## 4. Input Validation & Content Security
- [ ] All client parameters (headers, body, query parameters) are strictly typed and validated against schemas.
- [ ] Dynamic database statements use parameterized queries or ORM models (to prevent SQL Injection).
- [ ] Output rendering utilizes frameworks that auto-escape data (like React JSX) or applies sanitizers to prevent XSS.
- [ ] Outgoing HTTP requests validate target domains against a strict allowlist (to prevent SSRF).
