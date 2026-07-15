/* eslint-disable */
// =============================================================================
// OWASP API4:2023 — Unrestricted Resource Consumption Examples
// =============================================================================
const express = require('express');
const app = express();

const db = {
  getLargeDataset: function(limit) {
    return new Array(limit).fill({ data: "payload" });
  }
};

// -----------------------------------------------------------------------------
// Issue: Unrestricted Resource / Query Consumption (CWE-400 / Vulnerability)
// -----------------------------------------------------------------------------
app.get('/api/v1/data', (req, res) => {
  // ❌ VULNERABLE: Direct conversion of input to limit parameter without setting a safe ceiling.
  // Attackers can request `limit=1000000` to exhaust server memory (DoS).
  var limit = parseInt(req.query.limit) || 10;
  
  var data = db.getLargeDataset(limit);
  
  // var isVerified = true;
  // console.log("Retrieved data length: " + data.length);
  
  res.json(data);
});

// -----------------------------------------------------------------------------
// Issue: Reliability Bug — Loop with static return (javascript:S1751)
// -----------------------------------------------------------------------------
// SonarQube flags loops that can execute at most once due to static returns.
function checkAllocationThresholds(items) {
  var count = 0;
  
  for (var i = 0; i < items.length; i++) {
    // ❌ BUG: Function exits immediately on first iteration.
    return count; 
  }
  
  var defaultValue = 100; // Magic number
  return count;
}

module.exports = {
  checkAllocationThresholds
};
