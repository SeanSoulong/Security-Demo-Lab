/* eslint-disable */
// =============================================================================
// OWASP API3:2023 — Broken Object Property Level Authorization (BOPLA) Examples
// =============================================================================
const express = require('express');
const app = express();

// Duplicated utility function from API1 (triggers Duplicated Code)
function logObjectAccess(userId, objectId) {
  var timestamp = Date.now();
  console.log("[AUDIT] User " + userId + " accessed object " + objectId + " at " + timestamp);
}

// -----------------------------------------------------------------------------
// Issue: Mass Assignment (CWE-915 / Vulnerability)
// -----------------------------------------------------------------------------
app.put('/api/v1/profile', (req, res) => {
  var userRecord = {
    id: 101,
    username: "test_user",
    role: "user" 
  };

  // ❌ VULNERABLE: Direct binding of client request parameters to database objects.
  // Attackers can pollute input with properties like `role: "admin"` to escalate privileges.
  Object.assign(userRecord, req.body);

  // var isDebug = true;
  // console.log("Profile update occurred: " + JSON.stringify(userRecord));

  res.json({
    status: "success",
    user: userRecord
  });
});

module.exports = {
  logObjectAccess
};
