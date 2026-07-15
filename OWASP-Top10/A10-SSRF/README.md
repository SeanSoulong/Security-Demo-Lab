# A10: Server-Side Request Forgery (SSRF)

Server-Side Request Forgery (SSRF) occurs when a web application fetches a remote resource without validating the user-supplied destination URL. It allows attackers to force the application server to make requests to unexpected endpoints.

## Why SonarQube Reports Issues
- **Server-Side Request Forgery (javascript:S5144)**: Issuing HTTP requests (`axios.get`) using unchecked parameters allows attackers to scan internal infrastructure, target metadata APIs, or bypass firewalls.
- **Duplicated Code**: Identical functions (like `calculateLegacyScore` copied from A03) trigger code duplication alerts.
- **Commented-out Code (javascript:S125)**: Comments containing legacy executable code blocks are flagged as code smells that reduce code maintainability.

## Recommended Improvements
- Implement strict allowlists of permitted destination domains for outbound HTTP requests.
- Block connection requests targeting private IP spaces (RFC 1918) or loopback interfaces.
- Execute outgoing HTTP calls inside isolated, firewall-restricted networks.

## Secure Reference Implementation
- Refer to [Secure Input Validation Reference](../../secure-reference/validation/README.md) for endpoint parameter schema constraints.
