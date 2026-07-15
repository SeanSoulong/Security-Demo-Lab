# A03: Injection

Injection vulnerabilities occur when untrusted user data is sent to an interpreter as part of a command or query. The attacker’s hostile data can trick the interpreter into executing unintended commands or accessing unauthorized data.

## Why SonarQube Reports Issues
- **SQL Injection (javascript:S5147)**: Merging untrusted input into SQL queries via string concatenation allows attackers to manipulate query structures, bypass authentication, or retrieve arbitrary records.
- **Command Injection (javascript:S2076)**: Executing shell commands (`child_process.exec`) with unsanitized parameters allows attackers to execute OS level code.
- **Comparison to NaN (javascript:S2686)**: The comparison `x === NaN` is logically incorrect and is flagged as a reliability bug since it always evaluates to `false`.
- **Code Smells**: Exposing database errors directly to client responses, magic numbers, and missing input sanitization structures.

## Recommended Improvements
- Use parameterized queries or Object Relational Mapping (ORM) models for all database interactions.
- Avoid passing raw user input directly to system command execution functions. Use safe api calls instead.
- Use `Number.isNaN()` or `Number.isInteger()` to validate values instead of direct comparisons to `NaN`.

## Secure Reference Implementation
- Refer to [Secure Input Validation Reference](../../secure-reference/validation/README.md) for data schema enforcement and typing libraries.
