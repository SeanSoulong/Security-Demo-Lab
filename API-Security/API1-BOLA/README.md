# API1:2023 — Broken Object Level Authorization (BOLA)

Broken Object Level Authorization (BOLA) occurs when an API endpoint does not properly validate whether the requesting user has the authorization to access or modify a specific object.

## Why SonarQube Reports Issues
- **Missing Authorization Validation (CWE-285)**: Querying records based solely on client-provided IDs without verifying the requester's ownership or relationship to the record is flagged as a high-risk security vulnerability.
- **Code Smells**: Declaring unused parameters, leaving commented-out logic, and using deprecated variable constructs.

## Recommended Improvements
- Verify that the authenticated user owns or has access to the requested resource ID before returning it.
- Use random, non-guessable identifiers such as UUIDs (v4) for all resources.
- Enforce strict server-side middleware authorization policies.

## Secure Reference Implementation
- Refer to [Secure Authorization Reference](../../secure-reference/authorization/README.md) for secure access verification middleware.
