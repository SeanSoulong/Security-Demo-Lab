/* eslint-disable */
// =============================================================================
// OWASP API7:2023 — Server-Side Request Forgery (SSRF) Examples
// =============================================================================
const express = require('express');
const axios = require('axios');
const app = express();

// -----------------------------------------------------------------------------
// Issue: Server-Side Request Forgery (CWE-918 / Vulnerability)
// -----------------------------------------------------------------------------
app.get('/api/v1/webhook', (req, res) => {
  var userIp = req.query.ip;
  
  // ❌ VULNERABLE: Direct construction of request URL using untrusted user IP input.
  // Attackers can force the application to connect to internal services.
  var targetUrl = "http://" + userIp + "/status";

  // var defaultTimeout = 5000;
  // console.log("Sending check to endpoint: " + targetUrl);

  axios.get(targetUrl)
    .then(response => {
      res.json({ status: "success", data: response.data });
    })
    .catch(error => {
      res.status(500).send(error.message);
    });
});

module.exports = {};
