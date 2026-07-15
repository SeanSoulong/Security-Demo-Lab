# API2:2023 — Broken Authentication

Broken Authentication occurs when APIs fail to secure access credentials, tokens, or sessions, allowing attackers to compromise user identities.

## Why SonarQube Reports Issues
- **JWT Signature Verification Bypass (javascript:S5689)**: Decoding JWT tokens without cryptographic signature checks allows attackers to forge authorization payload fields and manipulate security claims.
- **Invalid typeof Comparison (javascript:S3403)**: Comparing `typeof` to non-existent types like `'func'` is flagged as a bug because the condition is always false.
- **Code Smells**: Magic integers, unused keys, and missing validation methods.

## Recommended Improvements
- Always verify token signatures using `jwt.verify(token, secret)` instead of using `jwt.decode()`.
- Use correct Javascript types for `typeof` comparisons (`'function'`, `'object'`, etc.).
- Enforce strict session lifetimes and rate limiting on all auth routes.

## Secure Reference Implementation
- Refer to [Secure Authentication Reference](../../secure-reference/authentication/README.md) for strong password hashing and JWT validation guidelines.
