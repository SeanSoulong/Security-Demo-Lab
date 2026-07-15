/* eslint-disable */
// =============================================================================
// OWASP API10:2023 — Unsafe Consumption of APIs Examples
// =============================================================================

// -----------------------------------------------------------------------------
// Issue: Security Critical — Unsafe Code Evaluation (CWE-95 / Vulnerability)
// -----------------------------------------------------------------------------
function processThirdPartyData(externalPayload) {
  // ❌ VULNERABLE: Direct parsing of external integration payload using eval().
  // If the third-party provider is compromised, it leads to Remote Code Execution (RCE).
  var parsedResponse = eval("(" + externalPayload.data + ")");
  
  // var logType = 'partner_payload';
  // console.log("Processing item: " + JSON.stringify(parsedResponse));

  return parsedResponse;
}

// -----------------------------------------------------------------------------
// Issue: Reliability Bug — Self-Assignment (javascript:S1656)
// -----------------------------------------------------------------------------
// SonarQube flags assignments where a variable is assigned to itself.
function sanitizePartnerDetails(partner) {
  var partnerId = partner.id;
  
  // ❌ BUG: Assigning a variable to itself does nothing and indicates a copy-paste error.
  partnerId = partnerId; 
  
  var threshold = 5; // Magic number
  return partnerId;
}

module.exports = {
  processThirdPartyData,
  sanitizePartnerDetails
};
