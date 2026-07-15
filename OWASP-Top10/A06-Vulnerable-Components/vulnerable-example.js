/* eslint-disable */
// =============================================================================
// OWASP A06: Vulnerable and Outdated Components — Vulnerable Code Examples
// =============================================================================

// -----------------------------------------------------------------------------
// Issue: Reliability Bug — Infinite Loop (javascript:S2184 / S2251)
// -----------------------------------------------------------------------------
function processComponentUpdates() {
  var updates = [1, 2, 3, 4, 5];
  
  // ❌ BUG: Loop counter 'i' decrements, causing an infinite loop.
  for (var i = 0; i < updates.length; i--) {
    console.log("Processing update: " + updates[i]);
  }
}

// -----------------------------------------------------------------------------
// Issue: Security Critical — Unsafe Eval Usage (CWE-95 / Vulnerability)
// -----------------------------------------------------------------------------
// SonarQube rule javascript:S1523 flags evaluation of dynamic strings.
function parseComponentMetadata(jsonString) {
  // ❌ VULNERABLE: eval() can execute arbitrary code contained within input strings.
  var parsed = eval("(" + jsonString + ")");
  return parsed;
}

// -----------------------------------------------------------------------------
// Issue: Code Smell — Useless Assignment (javascript:S1854)
// -----------------------------------------------------------------------------
function checkDependencyVersion() {
  // Useless assignment immediately overwritten
  var version = "1.0.0"; 
  version = "2.0.0";
  
  // Poor naming
  var res = version;
  return res;
}

module.exports = {
  processComponentUpdates,
  parseComponentMetadata,
  checkDependencyVersion
};
