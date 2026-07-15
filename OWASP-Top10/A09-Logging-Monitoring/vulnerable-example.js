/* eslint-disable */
// =============================================================================
// OWASP A09: Security Logging and Monitoring Failures — Vulnerable Code Examples
// =============================================================================

// -----------------------------------------------------------------------------
// Issue: Logging Sensitive Information (CWE-532 / Security Hotspot)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S5305 flags logging credentials or secrets.
function logUserAuthentication(username, password, token) {
  // ❌ VULNERABLE: Direct print of credentials and tokens to console logs.
  console.log("[AUTH] Verification event occurred for user: " + username);
  console.log("[DEBUG] Supplied Password: " + password + " | Session Token: " + token);
}

// -----------------------------------------------------------------------------
// Issue: Code Smell — Redundant Boolean Comparison (javascript:S2693)
// -----------------------------------------------------------------------------
function verifyAdminPermissions(user) {
  // ❌ CODE SMELL: Redundant comparison. 'user.isAdmin' is already boolean.
  // Use `if (user.isAdmin)` instead.
  if (user.isAdmin === true) {
    return true;
  }
  
  // Poor naming and magic numbers
  var x = 100;
  // console.log("Current log level check code " + x);
  
  return false;
}

module.exports = {
  logUserAuthentication,
  verifyAdminPermissions
};
