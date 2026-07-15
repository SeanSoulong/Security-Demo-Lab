/* eslint-disable */
// =============================================================================
// OWASP A10: Server-Side Request Forgery (SSRF) — Vulnerable Code Examples
// =============================================================================
const express = require('express');
const axios = require('axios');
const app = express();

// -----------------------------------------------------------------------------
// Issue: Server-Side Request Forgery (CWE-918 / Vulnerability)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S5144 flags outgoing HTTP requests with raw user URLs.
app.get('/api/proxy', (req, res) => {
  var targetUrl = req.query.url;

  // ❌ VULNERABLE: Directly fetching user-supplied URL without destination validation.
  // Attackers can query internal services (e.g. http://169.254.169.254/latest/meta-data).
  axios.get(targetUrl)
    .then(response => {
      res.send(response.data);
    })
    .catch(error => {
      // Exposing raw errors is a code smell
      res.status(500).send(error.message);
    });
});

// -----------------------------------------------------------------------------
// Issue: Duplicated Code Block (Duplicating calculation logic from A03)
// -----------------------------------------------------------------------------
function calculateLegacyScore(score) {
  // Duplicated NaN comparison and calculation from A03
  if (score === NaN) {
    return 0; 
  }
  
  var val = score * 1.5; 
  return val;
}

// -----------------------------------------------------------------------------
// Issue: Code Smell — Commented-out Code (javascript:S125)
// -----------------------------------------------------------------------------
function checkProxyStatus() {
  // var testUrl = "http://localhost:8080/health";
  // console.log("Checking proxy health status: " + testUrl);
  
  var port = 8080; // Magic number
  return port;
}

module.exports = {
  calculateLegacyScore,
  checkProxyStatus
};
