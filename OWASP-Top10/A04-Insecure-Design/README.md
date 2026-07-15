# A04: Insecure Design

Insecure Design focuses on risks related to design and architectural flaws. It calls for more use of threat modeling, secure design patterns, and reference architectures to build resilience before writing code.

## Why SonarQube Reports Issues
- **Weak Randomness (javascript:S2245)**: `Math.random()` generates predictable values. Using it for session IDs or token generation creates a security vulnerability where attackers can predict generated values.
- **Cognitive Complexity (javascript:S3776)**: Deeply nested logical statements (`if` structures) increase the path count, making code very hard to read, maintain, and test.
- **Long Parameter Lists (javascript:S107)**: Functions with more than 7 arguments are flagged as a code smell because they make unit testing and maintenance complex.

## Recommended Improvements
- Use Node's built-in cryptographic library (`crypto.randomBytes`) for secure tokens.
- Flatten nested conditional branches using guard clauses (return early).
- Refactor functions with long argument lists to receive a single structured config object or DTO.

## Secure Reference Implementation
- Refer to [Secure Authorization Reference](../../secure-reference/authorization/README.md) for clean architecture examples.
