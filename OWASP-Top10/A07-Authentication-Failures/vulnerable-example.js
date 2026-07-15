/* eslint-disable */
// =============================================================================
// OWASP A07: Identification and Authentication Failures — Vulnerable Code Examples
// =============================================================================

// -----------------------------------------------------------------------------
// Issue: Plaintext Password Storage and Comparison (CWE-307 / Bug)
// -----------------------------------------------------------------------------
function verifyUserLogin(inputUsername, inputPassword, dbUserRecord) {
  // ❌ VULNERABLE: Direct string comparison of plaintext passwords.
  if (inputPassword === dbUserRecord.password) {
    return true;
  }
  return false;
}

// -----------------------------------------------------------------------------
// Issue: Code Smell — Empty Catch Block (javascript:S108 / S2737)
// -----------------------------------------------------------------------------
// SonarQube flags catch blocks that ignore errors without any actions.
function updateSessionExpiry(session) {
  try {
    session.expireTime = Date.now() + 3600000;
  } catch (error) {
    // ❌ VULNERABLE CODE SMELL: Empty catch block ignores errors silently.
  }
}

// -----------------------------------------------------------------------------
// Issue: Maintainability — Method with Too Many Parameters (> 7 params)
// -----------------------------------------------------------------------------
function registerNewAuthUser(username, email, hash, salt, status, attempts, lastLogin, createdIp, deviceToken) {
  // Too many parameters increases cognitive complexity.
  var newUser = {
    username: username,
    email: email,
    hash: hash,
    salt: salt,
    status: status,
    attempts: attempts,
    lastLogin: lastLogin,
    createdIp: createdIp,
    deviceToken: deviceToken
  };
  return newUser;
}

// -----------------------------------------------------------------------------
// Issue: Weak Password Complexity Rules (CWE-521)
// -----------------------------------------------------------------------------
function isPasswordStrong(password) {
  // ❌ VULNERABLE: Only checking length, allowing weak dictionary/sequential characters.
  if (password.length >= 4) {
    return true; 
  }
  return false;
}

module.exports = {
  verifyUserLogin,
  updateSessionExpiry,
  registerNewAuthUser,
  isPasswordStrong
};
