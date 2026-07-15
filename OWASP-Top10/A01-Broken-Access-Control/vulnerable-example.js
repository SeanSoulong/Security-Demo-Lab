// =============================================================================
// OWASP A01: Broken Access Control — Vulnerable Code Examples
// =============================================================================
// This file contains vulnerable patterns demonstrating access control flaws.
// For educational use and static analysis scanning verification.
// =============================================================================

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = express();

// -----------------------------------------------------------------------------
// Scenario #1: Unverified Data in database query (IDOR / Broken Access Control)
// -----------------------------------------------------------------------------
// An attacker can modify the query parameter 'acct' to access any account number.
// Example: https://example.com/app/accountInfo?acct=notmyacct
app.get('/app/accountInfo', (req, res) => {
  const acct = req.query.acct;
  
  // ❌ VULNERABLE: Direct access to record without verifying if the
  // authenticated user is the owner of the requested account.
  db.query('SELECT * FROM accounts WHERE id = ?', [acct], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// -----------------------------------------------------------------------------
// Scenario #2: Forced Browsing (Missing Function-Level Access Control)
// -----------------------------------------------------------------------------
// Admin rights are required for access to the admin page, but no check is performed.
// Example: https://example.com/app/admin_getappInfo
app.get('/app/getappInfo', (req, res) => {
  res.json({ status: "Public system information" });
});

// ❌ VULNERABLE: Sensitive admin endpoint lacks authentication and authorization checks.
app.get('/app/admin_getappInfo', (req, res) => {
  res.json({
    status: "Success",
    sensitiveConfig: {
      db_host: "10.0.0.5",
      backup_frequency: "daily"
    }
  });
});

// -----------------------------------------------------------------------------
// Scenario #3: Client-Side Only Access Control
// -----------------------------------------------------------------------------
// The application hides admin links in the UI, but the API endpoint itself is fully exposed.
// An attacker can simply bypass the UI and hit the endpoint using curl:
// $ curl https://example.com/app/admin_getappInfo
app.post('/app/admin/deleteUser', (req, res) => {
  // ❌ VULNERABLE: Deletion command executed without verifying authorization role on the server
  const userId = req.body.id;
  db.query('DELETE FROM users WHERE id = ?', [userId], (err, result) => {
    res.json({ message: "User deleted" });
  });
});

// -----------------------------------------------------------------------------
// SonarQube Target: Overly Permissive CORS Policy (CWE-346 / A01)
// -----------------------------------------------------------------------------
// Triggers SonarQube rule javascript:S5122 (Security Hotspot)
app.use(cors({
  origin: '*', // ❌ Insecure: allows any origin to read credentialed responses
  credentials: true
}));

// -----------------------------------------------------------------------------
// SonarQube Target: JWT Signature Verification Bypass (CWE-287 / A01)
// -----------------------------------------------------------------------------
// Triggers SonarQube rule javascript:S5689 (Critical Vulnerability)
function verifyUserSession(token) {
  // ❌ Insecure: decode() only parses payload without checking the cryptographical signature
  const decoded = jwt.decode(token);
  return decoded;
}

module.exports = { verifyUserSession };
