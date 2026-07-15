# Secure Reference — Logging and Monitoring

This document details policies for security logging, threat monitoring, and response capabilities to ensure security incidents are detected early and logged traceably.

## Logging Requirements
- **High-Value Actions**: Log all logins (failed and successful), privilege level updates, resource deletions, and critical configuration changes.
- **Log Integrity**: Ensure logs are written to an external, write-once/read-many storage (WORM) to prevent manipulation by attackers.
- **Data Protection (GDPR/PII)**: Redact sensitive parameters (like passwords, credit cards, or API tokens) from log outputs.
- **Structured Formats**: Output logs in JSON format for compatibility with centralized logging solutions (e.g. SIEM, Splunk, Datadog).

## Safe Implementation Examples
### Safe Logger Configuration (Winston)
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json() // Structured JSON logs
  ),
  transports: [
    new winston.transports.Console()
  ]
});

// Example usage checking for credential scrubbing
function logUserAction(action, user, requestBody) {
  // Safe: Scrub password field before logging
  const safePayload = { ...requestBody };
  delete safePayload.password;
  delete safePayload.token;

  logger.info({
    event: action,
    userId: user.id,
    details: safePayload
  });
}
```
