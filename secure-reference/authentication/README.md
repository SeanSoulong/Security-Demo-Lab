# Secure Reference — Authentication

This document provides a set of secure development standards and design guidelines for implementing robust identification and authentication mechanisms.

## Authentication Checklist
- **Multi-Factor Authentication (MFA)**: Enforce MFA for administrative accounts and offer it as an option for regular users.
- **Password Policies**: Require passwords to be at least 12 characters, checked against common leaked lists, and support arbitrary characters.
- **Hashing Standards**: Use industry-standard, slow hashing functions like Argon2id or bcrypt with high work factors to protect passwords at rest.
- **Rate-Limiting**: Throttle authentication endpoints by IP and username to mitigate distributed brute-force attacks.

## Safe Implementation Examples
### Password Hashing (Node.js bcrypt)
```javascript
const bcrypt = require('bcrypt');
const SALT_ROUNDS = 12;

async function hashPassword(plaintextPassword) {
  // Safe: Uses strong bcrypt algorithm with sufficient salt rounds
  return await bcrypt.hash(plaintextPassword, SALT_ROUNDS);
}

async function verifyPassword(plaintextPassword, hashedPassword) {
  return await bcrypt.compare(plaintextPassword, hashedPassword);
}
```
