# Secure Reference — Input Validation and Sanitization

This document outlines standard practices for validating, typing, and sanitizing all inputs entering the application boundaries.

## Validation Principles
- **Allowlist over Denylist**: Specify exactly what characters, patterns, and types are allowed rather than attempting to filter out known bad values.
- **Syntactic Validation**: Enforce typing (e.g. integer, string, boolean), format constraints (e.g., regex patterns for emails/URLs), and bounds limits (e.g. string min/max length).
- **Semantic Validation**: Enforce business logic constraints (e.g. check if a state/country code is valid).
- **Sanitization**: Strip out dangerous sequences (like HTML tag markup) prior to rendering or querying.

## Safe Implementation Examples
### Request Validation Schema (Zod)
```javascript
const { z } = require('zod');

// Schema defines strict bounds and patterns
const userUpdateSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/),
  age: z.number().int().min(18).max(120).optional()
});

function validateUserInput(inputData) {
  // Safe: validates inputs and rejects extra fields automatically
  return userUpdateSchema.safeParse(inputData);
}
```
