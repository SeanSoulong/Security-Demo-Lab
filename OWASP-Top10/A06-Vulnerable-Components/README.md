# A06: Vulnerable and Outdated Components

Vulnerable and Outdated Components occurs when an application deploys outdated, deprecated, or insecure external dependencies (such as node modules, libraries, or OS components) that contain known vulnerabilities.

## Why SonarQube Reports Issues
- **Unsafe Code Execution (javascript:S1523)**: Using `eval()` allows the execution of arbitrary JavaScript code from untrusted sources, creating remote code execution (RCE) vectors.
- **Infinite Loop Bug (javascript:S2184)**: Loop statements where the index direction is wrong (e.g. `i--` instead of `i++`) create CPU exhaustion hangs.
- **Useless Assignments (javascript:S1854)**: Writing values to variables that are immediately overwritten without being read is flagged as dead code.

## Recommended Improvements
- Replace all calls to `eval()` with safe parsing options (e.g., `JSON.parse()`).
- Regularly audit third-party packages using `npm audit` or tools like Snyk.
- Ensure correct counter increments/decrements in loops to avoid execution lock-ups.

## Secure Reference Implementation
- Refer to [Secure Input Validation Reference](../../secure-reference/validation/README.md) for parsing inputs using clean JSON validation schemas.
