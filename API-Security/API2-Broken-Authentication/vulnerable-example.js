/* eslint-disable */
// =============================================================================
// OWASP API2:2023 — Broken Authentication Examples
// =============================================================================
const jwt = require('jsonwebtoken');

// -----------------------------------------------------------------------------
// Issue: JWT Verification Bypass / Signature Bypass (CWE-347 / Vulnerability)
// -----------------------------------------------------------------------------
function parseAuthToken(token) {
  // ❌ VULNERABLE: Only decodes the token payload without verifying the cryptographic signature.
  // Attackers can forge any payload and gain access by setting headers to algorithm 'none'.
  var decoded = jwt.decode(token);
  return decoded;
}

// -----------------------------------------------------------------------------
// Issue: Reliability Bug — Invalid typeof Comparison (javascript:S3403)
// -----------------------------------------------------------------------------
// SonarQube flags checks against types that cannot be returned by 'typeof'.
function validateTokenStructure(token) {
  // ❌ BUG: 'typeof' never returns 'func'. The correct type string is 'function'.
  // This condition will always evaluate to false.
  if (typeof token === 'func') {
    return false;
  }
  
  var minLength = 10; // Magic number
  return true;
}

// -----------------------------------------------------------------------------
// Issue: Code Smell — Unused Variables
// -----------------------------------------------------------------------------
function checkAuthExpiry(tokenPayload) {
  var unusedKey = "temp_value";
  var timeNow = Date.now();
  
  return true;
}

module.exports = {
  parseAuthToken,
  validateTokenStructure,
  checkAuthExpiry
};
