# API5:2023 — Broken Function Level Authorization

Broken Function Level Authorization occurs when access controls for administrative functions are not strictly validated, allowing standard users to execute privileged actions.

## Why SonarQube Reports Issues
- **Missing Function Level Verification (CWE-285)**: Exposing sensitive endpoints (like `DELETE` routes) without checking privileges is a severe vulnerability.
- **High Cognitive Complexity (javascript:S3776)**: Nesting numerous validation branches makes authorization logic fragile and prone to logic bypasses.
- **Code Smells**: Magic port definitions and commented audit trails.

## Recommended Improvements
- Secure all administrative endpoints behind a centralized authorization middleware.
- Refactor complex validation checks by splitting them into small, pure functions or returning early using guard clauses.
- Use explicit role hierarchies.

## Secure Reference Implementation
- Refer to [Secure Authorization Reference](../../secure-reference/authorization/README.md) for middleware role-checking standards.
