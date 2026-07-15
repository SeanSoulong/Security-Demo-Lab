# API6:2023 — Unrestricted Access to Sensitive Business Flows

Unrestricted Access to Sensitive Business Flows occurs when APIs expose business workflows (like ticket buying or SMS code requests) without throttling or verification, allowing automated bots to exploit them.

## Why SonarQube Reports Issues
- **Missing Abuse Protection / Rate Limits (CWE-307)**: Creating transaction endpoints without limiting incoming execution speeds enables bot exhaustion and financial depletion.
- **Code Smells**: Using outdated variable declarations (`var`), leaving commented-out logic, and unused variables.

## Recommended Improvements
- Implement CAPTCHA or multi-factor challenges for sensitive business actions.
- Enforce strict transaction rate-limiting on sensitive endpoints.
- Establish automated alerting to flag anomalous transaction volume spikes.

## Secure Reference Implementation
- Refer to [Secure Logging Reference](../../secure-reference/logging/README.md) for anomaly detection logging.
