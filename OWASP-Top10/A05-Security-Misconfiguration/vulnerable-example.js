/* eslint-disable */
// =============================================================================
// OWASP A05: Security Misconfiguration — Vulnerable Code Examples
// =============================================================================
const express = require('express');
const app = express();

// -----------------------------------------------------------------------------
// Issue: Detailed Error Message / Information Disclosure (CWE-209 / Bug)
// -----------------------------------------------------------------------------
app.get('/api/config', (req, res) => {
  try {
    throw new Error("Connection failed to internal port 5432");
  } catch (err) {
    // ❌ VULNERABLE: Sending stack trace in error responses exposes internal systems.
    res.status(500).json({
      error: err.message,
      stack: err.stack 
    });
  }
});

// -----------------------------------------------------------------------------
// Issue: Directory Indexing / Sensitive File Exposure (CWE-548)
// -----------------------------------------------------------------------------
// SonarQube flags configurations that expose system directories.
function exposeStaticFiles() {
  // ❌ VULNERABLE: Allowing directory indexing for internal public asset folders
  var serveIndex = require('serve-index');
  app.use('/files', express.static('public/files'), serveIndex('public/files', { 'icons': true }));
}

// -----------------------------------------------------------------------------
// Issue: Maintainability / Code Smells (Commented code, var keyword, unused var)
// -----------------------------------------------------------------------------
function configureSecurityHeaders() {
  // var isDev = true;
  // if (isDev) {
  //   console.log("Development mode security configurations");
  // }

  // Useless variables and poor naming
  var a = 1;
  var b = 2;
  var tempVal = a + b;

  // TODO: Fix missing helmet header middleware
}

module.exports = {
  exposeStaticFiles,
  configureSecurityHeaders
};
