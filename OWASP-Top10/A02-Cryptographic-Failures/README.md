# A02: Cryptographic Failures

Cryptographic failures occur when sensitive data is not properly protected in transit or at rest. This includes using weak hashing algorithms, hardcoding secret keys, disabling SSL/TLS verification, or transmitting data over unencrypted channels.

## Why SonarQube Reports Issues
- **Weak Hashing Algorithms (javascript:S2070)**: MD5 and SHA-1 are cryptographically broken and prone to collision attacks. SonarQube flags their usage to ensure they are replaced by secure modern hashes.
- **Hardcoded Secrets (javascript:S2068)**: Exposing passwords or tokens in source code creates high risk since they can be retrieved by anyone with access to the repository.
- **Disabled TLS Verification (javascript:S4844)**: Setting `NODE_TLS_REJECT_UNAUTHORIZED = '0'` disables certificate validation, making requests susceptible to Man-in-the-Middle (MitM) attacks.
- **Duplicated Code**: Identical blocks of code (like CORS configurations) across different files trigger duplication flags.
- **Code Smells**: Declaring unused parameters, using deprecated functions, leaving magic numbers, and commented-out code degrades maintainability.

## Recommended Improvements
- Replace MD5 and SHA-1 with modern password hashing functions (like `bcrypt` or `Argon2id`).
- Retrieve API keys, secrets, and database credentials from secure environment variables or vaults instead of hardcoding them.
- Ensure TLS certificate verification is always enabled.
- Avoid code duplication by centralizing configurations into common modules.

## Secure Reference Implementation
- Refer to [Secure Authentication Reference](../../secure-reference/authentication/README.md) for secure password hashing and encryption patterns.
