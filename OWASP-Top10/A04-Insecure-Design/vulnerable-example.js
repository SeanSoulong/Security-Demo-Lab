/* eslint-disable */
// =============================================================================
// OWASP A04: Insecure Design — Vulnerable Code Examples
// =============================================================================

// -----------------------------------------------------------------------------
// Issue: Weak Cryptographic Randomness (CWE-338 / Security Hotspot)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S2245 flags Math.random() for security contexts.
function generateResetToken() {
  // ❌ VULNERABLE: Math.random() is predictable and unsafe for password resets or sessions.
  var token = Math.random().toString(36).substring(2);
  return token;
}

// -----------------------------------------------------------------------------
// Issue: Code Smell — Long Parameter List (javascript:S107)
// -----------------------------------------------------------------------------
// Function accepting more than 7 parameters triggers Code Smell
function createAccountRecord(username, email, password, firstName, lastName, age, phone, address, role) {
  var user = {
    username: username,
    email: email,
    password: password,
    firstName: firstName,
    lastName: lastName,
    age: age,
    phone: phone,
    address: address,
    role: role
  };
  return user;
}

// -----------------------------------------------------------------------------
// Issue: Cognitive Complexity & Nested If-Statements (javascript:S3776)
// -----------------------------------------------------------------------------
// High nesting level and conditions trigger High Cognitive Complexity alerts.
function validateUserRegistration(data) {
  // Nesting Level 1
  if (data) {
    // Nesting Level 2
    if (data.username) {
      // Nesting Level 3
      if (data.username.length > 5) {
        // Nesting Level 4
        if (data.email) {
          // Nesting Level 5
          if (data.email.indexOf('@') !== -1) {
            // Nesting Level 6
            if (data.password) {
              if (data.password.length > 8) {
                // TODO: Save to DB
                return true;
              } else {
                return false;
              }
            }
          }
        }
      }
    }
  }
  return false;
}

module.exports = {
  generateResetToken,
  createAccountRecord,
  validateUserRegistration
};
