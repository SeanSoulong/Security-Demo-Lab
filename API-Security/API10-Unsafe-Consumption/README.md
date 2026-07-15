# API10:2023 — Unsafe Consumption of APIs

Unsafe Consumption of APIs happens when an API trusts data received from third-party APIs or integrations without validation.

## Why SonarQube Reports Issues
- **Unsafe Evaluation (javascript:S1523)**: Evaluating third-party parameters using `eval()` creates Remote Code Execution (RCE) vulnerabilities if the external provider is compromised or intercepted.
- **Self-Assignment (javascript:S1656)**: Re-assigning a variable to itself (`partnerId = partnerId`) is a reliability bug indicative of code copy-paste errors.
- **Code Smells**: Magic integers and commented execution steps.

## Recommended Improvements
- Apply strict typing and validation checks to all third-party payloads.
- Use safe JSON parsing libraries rather than evaluation engines.
- Refactor and clean up redundant variables.

## Secure Reference Implementation
- Refer to [Secure Input Validation Reference](../../secure-reference/validation/README.md) for strict input schema integration checks.
