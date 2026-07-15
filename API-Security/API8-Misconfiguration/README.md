# API8:2023 — Security Misconfiguration

Security Misconfiguration occurs when server options, CORS rules, or framework defaults are not hardened for production.

## Why SonarQube Reports Issues
- **Permissive CORS Setup (javascript:S5122)**: Utilizing wildcards (`*`) with credentials enabled allows arbitrary third-party pages to read sensitive API responses on behalf of authenticated clients.
- **Detailed Debug Mode (CWE-489)**: Activating diagnostic flags (`debugMode = true`) exposes connection strings and credentials to trace output logs.
- **Code Smells**: Magic integers and commented configuration lines.

## Recommended Improvements
- Define specific origin allowlists in the CORS configuration middleware.
- Disable debug logging configurations in production environments.
- Use secure configuration loaders.

## Secure Reference Implementation
- Refer to [Secure Logging Reference](../../secure-reference/logging/README.md) for clean debugging configuration formats.
