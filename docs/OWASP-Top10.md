# OWASP Top 10 — Application Security Risks

The OWASP Top 10 represents a broad consensus about the most critical security risks to web applications. Understanding these risks is essential for developers, security professionals, and organizations aiming to design and maintain secure software.

---

## 1. A01:2021 — Broken Access Control
Access control enforces policy so that users cannot act outside their intended permissions. Failures lead to unauthorized information disclosure, modification, or destruction of all data, or performing a business function outside the user's limits.
- **Key Vulnerabilities**: Insecure Direct Object References (IDOR), Privilege Escalation, CORS misconfiguration, Client-side access checks only.
- **Remediation**: Enforce least privilege, use server-side verification, validate ownership, deny access by default.

## 2. A02:2021 — Cryptographic Failures
Focuses on failures related to cryptography (or lack thereof), which often leads to sensitive data exposure or system compromise.
- **Key Vulnerabilities**: Cleartext transmission of data, weak hashing/encryption algorithms (MD5, SHA1, DES), hardcoded secret keys.
- **Remediation**: Use strong algorithms (AES-256, Argon2, bcrypt, SHA-256), encrypt data in transit and at rest, manage key rotations properly.

## 3. A03:2021 — Injection
Injection flaws occur when untrusted data is sent to an interpreter as part of a command or query. The attacker's hostile data can trick the interpreter into executing unintended commands or accessing data without proper authorization.
- **Key Vulnerabilities**: SQL injection, Command injection, Cross-Site Scripting (XSS), LDAP injection.
- **Remediation**: Use parameterized queries, object-relational mapping (ORMs), input sanitization, and context-aware output encoding.

## 4. A04:2021 — Insecure Design
Focuses on risks related to design flaws. A secure design is needed before coding, requiring threat modeling, secure design patterns, and reference architectures.
- **Key Vulnerabilities**: Missing business logic verification, insecure error handling, lack of threat modeling.
- **Remediation**: Integrate security requirements early in the SDLC, perform threat modeling, apply the principle of least privilege in design.

## 5. A05:2021 — Security Misconfiguration
Applications must be securely configured. Security misconfigurations are the most commonly seen issue.
- **Key Vulnerabilities**: Default accounts/passwords active, verbose error messages, directory listing enabled, missing security headers.
- **Remediation**: Automate hardening processes, disable default accounts, restrict directory browsing, set secure HTTP response headers.

## 6. A06:2021 — Vulnerable and Outdated Components
We are likely not to know the full depth of our supply chain. Using components with known vulnerabilities can compromise the entire application.
- **Key Vulnerabilities**: Outdated packages, unmaintained libraries, direct or transitive dependencies with CVEs.
- **Remediation**: Maintain an up-to-date Software Bill of Materials (SBOM), use automated scanning tools (npm audit, Snyk), update dependencies regularly.

## 7. A07:2021 — Identification and Authentication Failures
Confirmation of the user's identity, authentication, and session management is critical to protect against authentication-related attacks.
- **Key Vulnerabilities**: Credential stuffing, weak password policies, session hijacking, session fixation, JWT signature bypass.
- **Remediation**: Enforce multi-factor authentication (MFA), apply strict password complexity requirements, use secure session management, implement rate limiting.

## 8. A08:2021 — Software and Data Integrity Failures
Focuses on making assumptions related to software updates, critical data, and CI/CD pipelines without verifying integrity.
- **Key Vulnerabilities**: Insecure deserialization, malicious dependency injection in CI/CD pipelines, untrusted automatic updates.
- **Remediation**: Use digital signatures to verify integrity, scan dependencies in pipelines, sign code commits, use safe deserialization practices.

## 9. A09:2021 — Security Logging and Monitoring Failures
Without logging and monitoring, security breaches cannot be detected, monitored, or mitigated in a timely manner.
- **Key Vulnerabilities**: Missing log entries for critical events, local storage of logs, logs containing plaintext credentials.
- **Remediation**: Log access control failures, server-side validation failures, and high-value transactions. Store logs securely and implement real-time monitoring and alerting.

## 10. A10:2021 — Server-Side Request Forgery (SSRF)
SSRF flaws occur whenever a web application is fetching a remote resource without validating the user-supplied URL.
- **Key Vulnerabilities**: Fetching internal resources, scanning local ports via request parameters.
- **Remediation**: Sanitize and filter input destination URLs, use allowlists for target domains, disable HTTP redirections, isolate network segments.
