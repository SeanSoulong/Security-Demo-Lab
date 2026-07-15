# Secure Reference — Authorization

This document establishes guidelines for defining, checking, and maintaining secure access controls (RBAC/ABAC) at all application boundaries.

## Authorization Principles
- **Principle of Least Privilege**: Users should only have access to resources necessary to perform their roles.
- **Deny by Default**: Access must be explicitly granted; if a policy does not cover a request, it should be rejected.
- **Fail Securely**: If an authorization check encounters an error, it must fail in a closed state, blocking access.
- **Server-Side Verification**: Never rely on UI adjustments (like hiding buttons) for security. Always verify permissions on the API/server.

## Safe Implementation Examples
### Express authorization middleware (RBAC)
```javascript
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    // Ensure user session details exist
    if (!req.user || !req.user.role) {
      return res.status(403).json({ error: "Access Denied: Missing role metadata" });
    }
    
    // Fail secure: check if role is in the allowed list
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Access Denied: Insufficient permissions" });
    }
    
    next();
  };
}
```
