/* eslint-disable */
// =============================================================================
// OWASP A08: Software and Data Integrity Failures — Vulnerable Code Examples
// =============================================================================

// -----------------------------------------------------------------------------
// Issue: Insecure Deserialization (CWE-502 / Vulnerability)
// -----------------------------------------------------------------------------
// SonarQube flags deserialization logic that interprets serialized object formats.
function deserializeUserData(serializedInput) {
  // ❌ VULNERABLE: Direct evaluation of dynamic object representation.
  // Can trigger Remote Code Execution (RCE) by executing malicious payloads.
  var unserialize = require('node-serialize');
  var userObject = unserialize.unserialize(serializedInput);
  return userObject;
}

// -----------------------------------------------------------------------------
// Issue: Reliability Bug — Unreachable Code (javascript:S1763)
// -----------------------------------------------------------------------------
// SonarQube flags statements located after a return, break, or throw.
function checkIntegrityStatus(status) {
  if (status === 'valid') {
    return true;
    
    // ❌ BUG: The following lines can never be executed (unreachable code).
    console.log("Integrity check succeeded successfully.");
    var fallback = false;
    return fallback;
  }
  return false;
}

// -----------------------------------------------------------------------------
// Issue: Reliability Bug — Possible Null/Undefined Dereference (javascript:S2259)
// -----------------------------------------------------------------------------
function extractSignaturePayload(response) {
  // ❌ BUG: Accessing property 'signature' without checking if response or data is null/undefined.
  var signature = response.data.signature;
  return signature;
}

module.exports = {
  deserializeUserData,
  checkIntegrityStatus,
  extractSignaturePayload
};
