/* eslint-disable */
// =============================================================================
// OWASP A02: Cryptographic Failures — Vulnerable Code Examples
// =============================================================================
const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const app = express();

// Duplicated CORS setup from A01 to trigger Duplicated Code detection
app.use(cors({
  origin: '*', // ❌ Insecure: allows any origin to read credentialed responses
  credentials: true
}));

// -----------------------------------------------------------------------------
// Issue: Hardcoded Demo Credentials (CWE-798 / Security Hotspot)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S2068 will flag this as a hardcoded secret.
var DEMO_DATABASE_SECRET = "demo_db_password_123_placeholder"; 

// -----------------------------------------------------------------------------
// Issue: Weak Cryptographic Hash Algorithms (CWE-328 / Security Hotspot / Bug)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S2070 will flag MD5 and SHA-1 usage.
function hashUserPassword(password) {
  // ❌ VULNERABLE: MD5 is cryptographically broken and prone to collision attacks.
  var hash = crypto.createHash('md5').update(password).digest('hex');
  return hash;
}

function generateLegacySignature(data) {
  // ❌ VULNERABLE: SHA-1 is weak and deprecated.
  return crypto.createHash('sha1').update(data).digest('hex');
}

// -----------------------------------------------------------------------------
// Issue: Disabled TLS Verification (CWE-295 / Security Hotspot)
// -----------------------------------------------------------------------------
function configureExternalAgent() {
  // ❌ VULNERABLE: Disabling TLS certificate validation allows Man-in-the-Middle (MitM) attacks.
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'; 
}

// -----------------------------------------------------------------------------
// Issue: Maintainability / Code Smells (Unused parameters, commented code, magic numbers)
// -----------------------------------------------------------------------------
// Function with unused parameters and magic numbers
function encryptSessionToken(userId, unusedParam1, unusedParam2) {
  // FIXME: Replace this legacy encryption scheme
  // var algorithm = 'aes-128-ecb';
  // var cipher = crypto.createCipher(algorithm, DEMO_DATABASE_SECRET);
  
  var iterations = 1000; // Magic Number
  var keyLength = 16;    // Magic Number
  
  // Poor naming and unused variable
  var a = 42;
  
  return DEMO_DATABASE_SECRET;
}

module.exports = {
  hashUserPassword,
  generateLegacySignature,
  configureExternalAgent,
  encryptSessionToken
};
