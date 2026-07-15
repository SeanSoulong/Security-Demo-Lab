/* eslint-disable */
// =============================================================================
// OWASP API8:2023 — Security Misconfiguration Examples
// =============================================================================
const express = require('express');
const cors = require('cors');
const app = express();

// -----------------------------------------------------------------------------
// Issue: Overly Permissive CORS Origin Setup (CWE-346 / Security Hotspot)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S5122 flags wildcard origins with credentials enabled.
app.use(cors({
  origin: '*', // ❌ Insecure: allows any origin to read credentialed responses
  credentials: true
}));

// -----------------------------------------------------------------------------
// Issue: Security Hotspot — Exposing Detailed Debug Mode in Production
// -----------------------------------------------------------------------------
function configureDevelopmentSettings() {
  // ❌ VULNERABLE: Enabling detailed diagnostic outputs in production
  var debugMode = true; 
  
  if (debugMode) {
    console.log("[DEBUG] Starting database connection using admin username...");
  }
  
  var serverPort = 8080; // Magic number
  // var secureConnection = false; // commented code
}

module.exports = {
  configureDevelopmentSettings
};
