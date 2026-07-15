# OWASP API Security Top 10 — Critical API Risks

APIs are the backbone of modern web applications. The OWASP API Security Top 10 addresses the unique security risks associated with application programming interfaces (APIs).

---

## 1. API1:2023 — Broken Object Level Authorization (BOLA)
APIs tend to expose endpoints that handle object identifiers, creating a wide attack surface for Level Authorization issues.
- **Vulnerability**: User modifies an ID in an API request (e.g. `/api/v1/trips/10` to `/api/v1/trips/11`) to access another user's data without authorization checks.
- **Remediation**: Use session-based authorization checks, validate that the logged-in user owns the object, use non-sequential UUIDs.

## 2. API2:2023 — Broken Authentication
Authentication is a complex mechanism. Attackers exploit flaws in authentication processes to compromise tokens, passwords, or identities.
- **Vulnerability**: Missing rate-limiting on login endpoints, validating weak JWT signatures, exposing api keys in URLs.
- **Remediation**: Use standard authentication protocols (OAuth 2.0 / OIDC), enforce rate limiting, verify token signatures on the server.

## 3. API3:2023 — Broken Object Property Level Authorization (BOPLA)
This category combines Mass Assignment and Excessive Data Exposure. Attackers exploit endpoints to read or modify private properties that they shouldn't access.
- **Vulnerability**: Exposing user password hashes or internal IDs in API responses, allowing clients to modify their roles via parameter pollution (`role: "admin"` in JSON requests).
- **Remediation**: Use Data Transfer Objects (DTOs), define clear schemas/allowlists for inputs, do not return complete database models.

## 4. API4:2023 — Unrestricted Resource Consumption
APIs often fail to limit execution execution times, payload sizes, or concurrent API requests, leading to Denial of Service (DoS) or financial loss.
- **Vulnerability**: High API response size without pagination, sending massive JSON payloads that block CPU threads, lack of request rate limits.
- **Remediation**: Implement strict rate limits (throttling), validate request body size, paginate API responses, enforce timeouts.

## 5. API5:2023 — Broken Function Level Authorization
Complex access control policies with hierarchies, roles, and groups can have gaps where standard users execute administrative functions.
- **Vulnerability**: Changing the request method from `GET` to `DELETE` on a user management path, or accessing administrative functions via path manipulation (`/api/v1/admin/users`).
- **Remediation**: Deny access by default, enforce access checks for every single action/endpoint, use centralized RBAC/ABAC authorization.

## 6. API6:2023 — Unrestricted Access to Sensitive Business Flows
Attackers exploit automated workflows by automating requests to sensitive business features (like buying concert tickets or sending SMS verify requests) without detection.
- **Vulnerability**: Automated bots booking all available appointments, spamming registration flows, depleting resources.
- **Remediation**: Implement bot detection (CAPTCHA), rate-limit sensitive business flows, analyze client behavior profiles.

## 7. API7:2023 — Server-Side Request Forgery (SSRF)
SSRF occurs when an API fetches a resource without validating the user-supplied URL.
- **Vulnerability**: Providing an internal IP (e.g. `http://169.254.169.254/latest/meta-data`) as an export/webhook endpoint.
- **Remediation**: Whitelist permitted target domains, isolate the request service on a separate VLAN, block connections to localhost and private networks.

## 8. API8:2023 — Security Misconfiguration
APIs often rely on configurations that are not hardened, exposing backend services or system information.
- **Vulnerability**: Permissive CORS origins (`Access-Control-Allow-Origin: *`), stack traces in error messages, active default passwords.
- **Remediation**: Hardened configurations across services, disable directory listing, return custom error messages, keep security headers set.

## 9. API9:2023 — Improper Inventory Management
Modern applications run many APIs. Having outdated, deprecated, or unmapped versions exposes vulnerabilities.
- **Vulnerability**: Shadow APIs (undocumented endpoints), staging environments exposing old endpoints, lack of API documentation.
- **Remediation**: Catalog all API hosts and endpoints, document APIs with OpenAPI/Swagger, decommission old versions.

## 10. API10:2023 — Unsafe Consumption of APIs
APIs often trust data received from third-party APIs without sanitizing or verifying it.
- **Vulnerability**: SQL injection or XSS payloads imported from external partner integrations.
- **Remediation**: Apply strict input validation and sanitization on all data received from external integrations, encrypt data channels.
