# A07: Identification and Authentication Failures

Identification and Authentication Failures happen when credentials verification checks, session IDs, or password requirements are weak, enabling attackers to hijack sessions or brute-force user credentials.

## Why SonarQube Reports Issues
- **Plaintext Comparisons (CWE-307)**: Comparing passwords using plain string comparisons (`===`) is highly vulnerable. It lacks proper cryptographic hashing and exposes the system to timing attacks.
- **Empty Catch Blocks (javascript:S108)**: Leaving catch blocks empty suppresses system exceptions silently. This makes diagnosing software failures impossible and masks execution bugs.
- **Excessive Parameters (javascript:S107)**: Functions with more than 7 arguments are flagged as poor architecture that hurts maintainability.
- **Weak Passwords (CWE-521)**: Simple password length rules of 4 characters fail modern complexity requirements.

## Recommended Improvements
- Always hash passwords with salted modern algorithms (such as `bcrypt` or `Argon2id`).
- Log or rethrow errors inside catch blocks to ensure system transparency.
- Refactor parameters to use structured data containers or objects.

## Secure Reference Implementation
- Refer to [Secure Authentication Reference](../../secure-reference/authentication/README.md) for password hashing and validation implementation standards.
