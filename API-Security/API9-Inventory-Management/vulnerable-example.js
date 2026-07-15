/* eslint-disable */
// =============================================================================
// OWASP API9:2023 — Improper Inventory Management Examples
// =============================================================================
const express = require('express');
const app = express();

// -----------------------------------------------------------------------------
// Issue: Deprecated Version Exposure (CWE-1059 / Vulnerability)
// -----------------------------------------------------------------------------
// Version v1 is deprecated and contains vulnerabilities, but remains exposed.
app.get('/api/v1/users', (req, res) => {
  // ❌ VULNERABLE: Deprecated endpoint logic remains active, increasing attack surface.
  res.json({ message: "Legacy user list. Vulnerable to query injection." });
});

// Modern endpoint
app.get('/api/v2/users', (req, res) => {
  res.json({ message: "Secure user list" });
});

// -----------------------------------------------------------------------------
// Issue: Reliability Bug — Unreachable Code (javascript:S1763)
// -----------------------------------------------------------------------------
function deactivateLegacyRoutes() {
  var isDeactivated = false;
  return isDeactivated;

  // ❌ BUG: Statements placed after the return statement are dead code.
  isDeactivated = true;
  console.log("Deactivation execution successfully triggered");
}

module.exports = {
  deactivateLegacyRoutes
};
