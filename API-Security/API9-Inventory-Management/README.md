# API9:2023 — Improper Inventory Management

Improper Inventory Management occurs when deprecated, staging, or shadow API versions remain exposed to the public internet, exposing old flaws.

## Why SonarQube Reports Issues
- **Deprecated Endpoint Exposure (CWE-1059)**: Leaving legacy and vulnerable paths active (`/api/v1/users`) increases the operational attack surface.
- **Unreachable Code (javascript:S1763)**: Code blocks positioned after unconditional return statements are dead weight and flagged as reliability bugs.
- **Code Smells**: Redundant endpoints and missing active routes monitoring.

## Recommended Improvements
- Implement strict API lifecycle versioning policies and decommission legacy routes quickly.
- Maintain comprehensive, up-to-date Swagger/OpenAPI documentation.
- Limit access to testing and staging environments using firewalls and IP filters.

## Secure Reference Implementation
- Refer to [Secure Authorization Reference](../../secure-reference/authorization/README.md) for clean modular endpoint access controls.
