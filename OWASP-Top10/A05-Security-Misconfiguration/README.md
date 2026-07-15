# A05: Security Misconfiguration

Security Misconfiguration can happen at any level of an application stack, including network services, platform, web server, application server, framework, database, and custom code.

## Why SonarQube Reports Issues
- **Information Exposure through Error Messages (javascript:S5305)**: Exposing detailed stack traces (`err.stack`) gives attackers valuable insight into server framework versions, file layouts, and internal library structures.
- **Directory Indexing (javascript:S5693)**: Exposing file lists without strict authentication allows unauthorized users to read confidential internal assets.
- **Code Smells**: Using the outdated `var` keyword, leaving commented-out debug statements, and unused values degrade code maintainability.

## Recommended Improvements
- Implement generic error handlers that hide stack traces from users while writing detailed errors to secure servers logs.
- Disable directory listing configurations across all environments.
- Use libraries like `helmet` to automatically load secure HTTP headers (e.g. HSTS, CSP).

## Secure Reference Implementation
- Refer to [Secure Logging Reference](../../secure-reference/logging/README.md) for secure diagnostic details auditing.
