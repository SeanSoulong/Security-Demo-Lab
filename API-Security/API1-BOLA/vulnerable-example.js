/* eslint-disable */
// =============================================================================
// OWASP API1:2023 — Broken Object Level Authorization (BOLA) Examples
// =============================================================================
const express = require('express');
const app = express();

const db = {
  query: function(sql, params, callback) {
    callback(null, []);
  }
};

// Helper utility function for logging (to be duplicated in API3)
function logObjectAccess(userId, objectId) {
  var timestamp = Date.now();
  console.log("[AUDIT] User " + userId + " accessed object " + objectId + " at " + timestamp);
}

// -----------------------------------------------------------------------------
// Issue: Broken Object Level Authorization (CWE-285 / Vulnerability)
// -----------------------------------------------------------------------------
app.get('/api/v1/orders/:orderId', (req, res) => {
  var orderId = req.params.orderId;
  
  // ❌ VULNERABLE: Direct access based solely on user-supplied orderId parameter
  // without validating if the logged-in user is authorized to view this specific order.
  db.query('SELECT * FROM orders WHERE id = ?', [orderId], (err, results) => {
    if (err) {
      res.status(500).send(err.message);
    } else {
      res.json(results);
    }
  });
});

// -----------------------------------------------------------------------------
// Issue: Maintainability / Code Smells
// -----------------------------------------------------------------------------
function updateAccountStatus(acctId, status, unusedOption) {
  // var mode = 'active';
  // console.log("Checking mode settings");

  var success = true;
  return success;
}

module.exports = {
  logObjectAccess,
  updateAccountStatus
};
