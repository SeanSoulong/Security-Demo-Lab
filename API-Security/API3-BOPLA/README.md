# API3:2023 — Broken Object Property Level Authorization (BOPLA)

BOPLA combines mass assignment and excessive data exposure risks, occurring when an API allows endpoints to modify or read properties they shouldn't access.

## Why SonarQube Reports Issues
- **Mass Assignment Vulnerability (CWE-915)**: Dynamically mapping request parameters to database objects (`Object.assign`) allows parameters like `role` or `isAdmin` to be overwritten, causing privilege escalations.
- **Duplicated Code**: Identical function definitions (such as `logObjectAccess` copied from API1) are flagged as duplication.
- **Code Smells**: Commented-out debugging code blocks and magic variables.

## Recommended Improvements
- Define precise input validation schemas using libraries like `Zod` or `Joi`.
- Only update fields explicitly allowed on the server-side (allowlist fields).
- Separate API data representations using Data Transfer Objects (DTOs).

## Secure Reference Implementation
- Refer to [Secure Input Validation Reference](../../secure-reference/validation/README.md) for schemas mapping and DTO validation.
