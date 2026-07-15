/* eslint-disable */
// =============================================================================
// OWASP A03: Injection — Vulnerable Code Examples
// =============================================================================
const { exec } = require('child_process');
const express = require('express');
const app = express();

// Mock database connection for illustration
const db = {
  query: function(sql, callback) {
    callback(null, []);
  }
};

// -----------------------------------------------------------------------------
// Issue: SQL Injection (CWE-89 / Vulnerability)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S5147 will flag this SQL Injection risk.
app.get('/api/users', (req, res) => {
  var username = req.query.username;

  // ❌ VULNERABLE: Direct string concatenation of untrusted input into SQL query.
  var sql = "SELECT * FROM users WHERE username = '" + username + "'";

  db.query(sql, function(err, results) {
    if (err) {
      // Code smell: exposing raw system details
      res.status(500).send(err.message); 
    } else {
      res.json(results);
    }
  });
});

// -----------------------------------------------------------------------------
// Issue: Command Injection (CWE-78 / Vulnerability)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S2076 flags user inputs executed in OS shells.
app.post('/api/ping', (req, res) => {
  var host = req.body.host;

  // ❌ VULNERABLE: Executing shell command directly concatenating user input.
  exec("ping -c 4 " + host, (err, stdout, stderr) => {
    // TODO: Handle logs securely
    res.send(stdout);
  });
});

// -----------------------------------------------------------------------------
// Issue: Reliability Bug — Direct Comparison with NaN (javascript:S2686)
// -----------------------------------------------------------------------------
function calculateAccessScore(score) {
  // ❌ BUG: NaN is never equal to NaN. This condition is always false.
  // Use Number.isNaN(score) instead.
  if (score === NaN) {
    return 0; 
  }
  
  // Poor naming and magic numbers
  var val = score * 1.5; 
  return val;
}

module.exports = {
  calculateAccessScore
};
