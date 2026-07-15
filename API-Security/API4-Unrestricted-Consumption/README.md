# API4:2023 — Unrestricted Resource Consumption

Unrestricted Resource Consumption happens when APIs do not enforce restrictions on resource allocation (CPU, memory, execution times, or file sizes).

## Why SonarQube Reports Issues
- **Unbounded Memory Allocation (CWE-400)**: Accepting user-provided parameters directly for record allocation count (`db.getLargeDataset(limit)`) allows attackers to initiate memory exhaustion Denial of Service (DoS) events.
- **Single Iteration Loops (javascript:S1751)**: Loops returning values statically in the first iteration are reliability bugs that represent programmer mistakes.
- **Code Smells**: Magic integers and commented debug blocks.

## Recommended Improvements
- Enforce strict ceiling boundaries (e.g. `Math.min(limit, 100)`) on pagination inputs.
- Implement rate limiting (throttling) on public API endpoints.
- Ensure loop logic executes to completion instead of returning prematurely.

## Secure Reference Implementation
- Refer to [Secure Input Validation Reference](../../secure-reference/validation/README.md) for strict query parameters boundary verification.
