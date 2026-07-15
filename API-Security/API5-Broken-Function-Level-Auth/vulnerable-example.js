/* eslint-disable */
// =============================================================================
// OWASP API5:2023 — Broken Function Level Authorization Examples
// =============================================================================
const express = require('express');
const app = reportApp = express();

// -----------------------------------------------------------------------------
// Issue: Missing Function-Level Access Control (CWE-285 / Vulnerability)
// -----------------------------------------------------------------------------
// Standard endpoint verifies access, but administrative modifications are exposed without validation.
app.get('/api/v1/users', (req, res) => {
  res.json({ status: "success", info: "Standard user list" });
});

// ❌ VULNERABLE: Admin deletion endpoint exposes capability without middleware auth checks.
app.delete('/api/v1/users/:userId', (req, res) => {
  res.json({ status: "success", message: "User deleted successfully" });
});

// -----------------------------------------------------------------------------
// Issue: Cognitive Complexity — Highly Nested Permission Checks (javascript:S3776)
// -----------------------------------------------------------------------------
function checkComplexRoleRequirements(user, domain, action, context) {
  // Nesting Level 1
  if (user) {
    // Nesting Level 2
    if (user.isActive) {
      // Nesting Level 3
      if (domain === 'admin') {
        // Nesting Level 4
        if (action === 'delete') {
          // Nesting Level 5
          if (context.ipAddress === '127.0.0.1') {
            // Nesting Level 6
            if (user.role === 'SuperAdmin') {
              // var port = 8080;
              // console.log("Audit log verify passed");
              return true;
            }
          }
        }
      }
    }
  }
  return false;
}

module.exports = {
  checkComplexRoleRequirements
};
