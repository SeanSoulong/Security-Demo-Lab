# A08: Software and Data Integrity Failures

Software and data integrity failures relate to code and infrastructure that does not protect against integrity violations. This includes deserializing untrusted data without verification, relying on unverified CDN libraries, or failing to audit plugins.

## Why SonarQube Reports Issues
- **Insecure Deserialization (CWE-502)**: Reconstructing arbitrary object states using libraries like `node-serialize` or custom functions allows attackers to construct payloads that hijack CPU control structures, leading to Remote Code Execution (RCE).
- **Unreachable Code (javascript:S1763)**: Code placed after a unconditional return statement is dead weight. It indicates logic flaws, dead variables, or maintenance bugs.
- **Null Dereference Bugs (javascript:S2259)**: Reading properties from potentially null or undefined objects triggers runtime application crashes.

## Recommended Improvements
- Avoid using unsafe deserialization formats. Prefer standard schemas like JSON parse with validation mapping.
- Apply rigorous null-checks or use optional chaining operators (`?.`) to avoid crashing threads.
- Remove all unreachable code blocks to maintain clean code bases.

## Secure Reference Implementation
- Refer to [Secure Input Validation Reference](../../secure-reference/validation/README.md) for strict serialization mappings.
