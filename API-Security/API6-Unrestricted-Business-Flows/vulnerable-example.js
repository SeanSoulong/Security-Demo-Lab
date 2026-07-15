/* eslint-disable */
// =============================================================================
// OWASP API6:2023 — Unrestricted Access to Sensitive Business Flows Examples
// =============================================================================
const express = require('express');
const app = express();

// -----------------------------------------------------------------------------
// Issue: Missing Rate Limiting / Abuse Prevention (CWE-307 / Security Hotspot)
// -----------------------------------------------------------------------------
// SonarQube flags endpoints that allow repetitive actions without validation or throttling.
app.post('/api/v1/coupons/claim', (req, res) => {
  // ❌ VULNERABLE: Business logic lacks bot protection, rate limits, or verification.
  // Attackers can claim all available discount codes in seconds using automated tools.
  var couponCode = req.body.code;
  
  // var mode = 'production';
  // console.log("Claim processing started: " + couponCode);
  
  res.json({
    status: "success",
    message: "Coupon " + couponCode + " claimed successfully."
  });
});

// -----------------------------------------------------------------------------
// Issue: Code Smell — Unused Variable and Var Keyword
// -----------------------------------------------------------------------------
function verifyBusinessCapacity() {
  var limit = 1000; // Magic number
  var unusedConstant = "temporary_flow_details";
  
  return limit;
}

module.exports = {
  verifyBusinessCapacity
};
