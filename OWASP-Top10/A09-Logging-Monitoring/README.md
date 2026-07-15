# A09: Security Logging and Monitoring Failures

Security Logging and Monitoring Failures occur when security events are not logged, logs are missing context, logging levels are misconfigured, or sensitive parameters are exposed in log targets.

## Why SonarQube Reports Issues
- **Logging Sensitive Information (javascript:S5305)**: Exposing cleartext secrets (passwords, JWT tokens, etc.) to stdout/logs creates severe vulnerabilities since logs are stored in databases or viewed by support teams.
- **Redundant Boolean Comparison (javascript:S2693)**: Writing `if (value === true)` is a code smell that degrades readability.
- **Code Smells**: Incomplete configurations, commented-out troubleshooting scripts, and magic constants.

## Recommended Improvements
- Sanitize and redact passwords, keys, and personal identifiers (PII) before logging.
- Write logs in structured formats (like JSON) using secure log libraries (e.g. `winston`).
- Avoid redundant comparison syntax.

## Secure Reference Implementation
- Refer to [Secure Logging Reference](../../secure-reference/logging/README.md) for clean audit trailing patterns.
