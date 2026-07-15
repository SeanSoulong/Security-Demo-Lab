# API7:2023 — Server-Side Request Forgery (SSRF)

SSRF occurs when an API endpoint processes user-provided inputs to perform outbound network requests without destination validation.

## Why SonarQube Reports Issues
- **SSRF Vulnerability (javascript:S5144)**: Concatenating IP addresses or hosts directly into outgoing HTTP connections allows attackers to probe internal networks or exploit cloud infrastructure metadata endpoints.
- **Code Smells**: Magic values and commented-out code snippets.

## Recommended Improvements
- Implement strict allowlists of permitted destination domains for outgoing requests.
- Prevent connection attempts to local loopback and private IP blocks (RFC 1918).
- Perform strict syntactical URL filtering.

## Secure Reference Implementation
- Refer to [Secure Input Validation Reference](../../secure-reference/validation/README.md) for strict input mapping strategies.
