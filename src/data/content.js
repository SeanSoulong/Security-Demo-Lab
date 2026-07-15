// =============================================================================
// A01: Broken Access Control — Educational Content Data
// =============================================================================
// This module is for security awareness and developer education only.
// Code examples are illustrative and are NOT functional implementations.
// =============================================================================

export const heroContent = {
  badge: 'OWASP Top 10 — 2025',
  title: 'A01: Broken Access Control',
  subtitle:
    'Access control enforces policy so that users cannot act outside their intended permissions. When these controls fail, attackers can access unauthorized data, modify records, or escalate privileges.',
  severity: 'Critical',
  cwe: 'CWE-284',
  stats: [
    { label: 'Incidence Rate', value: '55.97%' },
    { label: 'Max Incidence', value: '94.55%' },
    { label: 'Mapped CWEs', value: '34' },
    { label: 'CVEs Logged', value: '318K+' },
  ],
};

export const overviewContent = {
  title: 'What is Broken Access Control?',
  description:
    'Broken Access Control occurs when an application does not properly enforce restrictions on what authenticated users are allowed to do. Attackers can exploit these flaws to access unauthorized functionality or data, such as viewing other users\' accounts, modifying data, or changing access rights.',
  causes: [
    {
      title: 'Missing Server-Side Checks',
      description:
        'Relying solely on client-side access controls that can be easily bypassed by modifying requests directly.',
      icon: 'ServerCrash',
    },
    {
      title: 'Insecure Direct Object References',
      description:
        'Using predictable identifiers (sequential IDs) without verifying the requesting user has permission to access the referenced resource.',
      icon: 'Link',
    },
    {
      title: 'Metadata Manipulation',
      description:
        'Allowing users to tamper with JWT tokens, cookies, hidden fields, or API parameters to elevate their privileges.',
      icon: 'FileWarning',
    },
    {
      title: 'CORS Misconfiguration',
      description:
        'Overly permissive Cross-Origin Resource Sharing (CORS) policies that allow unauthorized domains to access protected API endpoints.',
      icon: 'Globe',
    },
    {
      title: 'Missing Function-Level Checks',
      description:
        'Failing to enforce authorization at the function or endpoint level, allowing users to access admin features through URL manipulation.',
      icon: 'ShieldOff',
    },
    {
      title: 'Force Browsing',
      description:
        'Users accessing pages or APIs beyond their authorization level by directly entering URLs that should be restricted.',
      icon: 'Navigation',
    },
  ],
};

export const attackExamples = [
  {
    id: 'idor',
    title: 'Insecure Direct Object Reference (IDOR)',
    scenario:
      'An attacker modifies a URL parameter from /api/users/123/profile to /api/users/456/profile to view or edit another user\'s data without authorization checks.',
    impact: 'Unauthorized access to any user\'s personal information, potentially exposing sensitive data like addresses, payment details, or private messages.',
    riskLevel: 'high',
  },
  {
    id: 'privilege-escalation',
    title: 'Privilege Escalation',
    scenario:
      'A standard user modifies a request parameter (e.g., role=admin or isAdmin=true) or tampers with a JWT token to gain elevated privileges without proper server-side role verification.',
    impact: 'Complete takeover of administrative functions, including user management, configuration changes, and data exfiltration.',
    riskLevel: 'critical',
  },
  {
    id: 'force-browsing',
    title: 'Force Browsing to Admin Pages',
    scenario:
      'An unauthenticated or low-privilege user directly navigates to /admin/dashboard or /api/admin/users, bypassing client-side route guards that are not enforced on the server.',
    impact: 'Access to admin-only dashboards, user lists, system settings, and other privileged functionality.',
    riskLevel: 'high',
  },
  {
    id: 'cors-abuse',
    title: 'CORS Policy Exploitation',
    scenario:
      'A malicious website sends cross-origin requests to an API that responds with Access-Control-Allow-Origin: *, allowing the attacker\'s site to read sensitive data from authenticated API endpoints.',
    impact: 'Cross-site data theft, session hijacking, and unauthorized actions performed on behalf of legitimate users.',
    riskLevel: 'medium',
  },
  {
    id: 'path-traversal',
    title: 'Path Traversal',
    scenario:
      'An attacker manipulates file path parameters (e.g., /api/files?path=../../etc/passwd) to access files and directories outside the intended scope.',
    impact: 'Exposure of server configuration files, credentials, source code, and other sensitive system resources.',
    riskLevel: 'critical',
  },
];

export const unsafeCodeExample = {
  title: '⚠️ VULNERABLE PATTERN — Do Not Use in Production',
  language: 'javascript',
  description:
    'This example demonstrates common broken access control patterns. It is displayed as TEXT ONLY and is NOT functional code. Never implement these patterns.',
  code: `// ============================================================
// ⚠️  WARNING: INSECURE PATTERN — FOR EDUCATIONAL PURPOSES ONLY
// ⚠️  This code is intentionally flawed to illustrate broken
// ⚠️  access control vulnerabilities. DO NOT use in production.
// ============================================================

// ❌ INSECURE: No authorization check — any authenticated user
//    can access any other user's profile by changing the ID
app.get('/api/users/:id/profile', (req, res) => {
  const user = db.findUserById(req.params.id);
  res.json(user);  // No ownership verification!
});

// ❌ INSECURE: Client-side role check only — easily bypassed
//    by modifying the request or removing the header
app.get('/api/admin/users', (req, res) => {
  // Only checking a client-sent header, not server state
  if (req.headers['x-user-role'] === 'admin') {
    res.json(db.getAllUsers());
  }
});

// ❌ INSECURE: Trusting client-supplied role in request body
app.post('/api/users', (req, res) => {
  const newUser = {
    name: req.body.name,
    role: req.body.role,  // User can set their own role!
  };
  db.createUser(newUser);
});`,
};

export const secureCodeExample = {
  title: '✅ SECURE PATTERN — Recommended Implementation',
  language: 'javascript',
  description:
    'This example demonstrates proper access control patterns that should be followed in production applications.',
  code: `// ============================================================
// ✅  SECURE PATTERN — Recommended Implementation
// ============================================================

// ✅ SECURE: Verify ownership — user can only access their own profile
//    The authenticated user's ID comes from the verified session/JWT
app.get('/api/users/:id/profile', authenticate, (req, res) => {
  // req.user is set by the authenticate middleware from a
  // verified JWT or session — NOT from the request body
  if (req.user.id !== req.params.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  const user = db.findUserById(req.params.id);
  res.json(user);
});

// ✅ SECURE: Server-side role verification via middleware
//    The authorize middleware checks the role in the server-side
//    session or verified JWT — not a client header
app.get('/api/admin/users',
  authenticate,
  authorize(['admin']),  // Server-side role check
  (req, res) => {
    auditLog.record({
      action: 'LIST_ALL_USERS',
      performedBy: req.user.id,
      timestamp: new Date().toISOString(),
    });
    res.json(db.getAllUsers());
  }
);

// ✅ SECURE: Server assigns the role — ignoring client input
app.post('/api/users', authenticate, authorize(['admin']), (req, res) => {
  const newUser = {
    name: sanitize(req.body.name),
    role: 'user',  // Server assigns default role, not client
  };
  db.createUser(newUser);
});

// ✅ SECURE: Reusable authorization middleware
function authorize(allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      auditLog.record({
        action: 'UNAUTHORIZED_ACCESS_ATTEMPT',
        performedBy: req.user?.id || 'unknown',
        resource: req.originalUrl,
        timestamp: new Date().toISOString(),
      });
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}`,
};

export const bestPractices = [
  {
    title: 'Server-Side Authorization',
    description:
      'Always enforce access control checks on the server. Never rely on client-side logic, hidden fields, or UI element visibility to restrict access.',
    icon: 'Server',
    color: 'indigo',
  },
  {
    title: 'Principle of Least Privilege',
    description:
      'Grant users the minimum level of access required to perform their tasks. Default to no access and explicitly grant only what is needed.',
    icon: 'ShieldCheck',
    color: 'blue',
  },
  {
    title: 'Deny by Default',
    description:
      'Configure all resources to be inaccessible by default. Require explicit authorization grants for each resource and action.',
    icon: 'ShieldAlert',
    color: 'red',
  },
  {
    title: 'Ownership Validation',
    description:
      'Validate that the requesting user owns the resource they are attempting to access. Use server-side session data, not client-supplied identifiers.',
    icon: 'UserCheck',
    color: 'green',
  },
  {
    title: 'Comprehensive Logging',
    description:
      'Log all access control failures and alert administrators. Include user identity, timestamp, resource, and action in audit logs.',
    icon: 'FileText',
    color: 'amber',
  },
  {
    title: 'Automated Security Testing',
    description:
      'Include access control tests in your CI/CD pipeline. Use integration tests that verify unauthorized access attempts are properly rejected.',
    icon: 'TestTube',
    color: 'indigo',
  },
];

export const detectionMethods = [
  {
    title: 'Code Review',
    description:
      'Manually review authorization logic for every endpoint. Check that all CRUD operations verify user permissions before proceeding. Look for missing authorization middleware.',
    icon: 'Code',
  },
  {
    title: 'Penetration Testing',
    description:
      'Simulate real-world attacks by attempting to access resources as different user roles. Test IDOR, privilege escalation, and force browsing scenarios.',
    icon: 'Crosshair',
  },
  {
    title: 'Automated Security Scanners',
    description:
      'Use DAST tools (like OWASP ZAP, Burp Suite) to automatically discover access control issues by fuzzing parameters and testing multiple user contexts.',
    icon: 'Radar',
  },
  {
    title: 'Static Analysis (SonarQube)',
    description:
      'Configure SonarQube security rules to detect missing authorization checks, hardcoded credentials, and insecure patterns in your codebase.',
    icon: 'Search',
  },
  {
    title: 'Manual Testing',
    description:
      'Use browser developer tools or API clients (like Postman) to modify request parameters, tokens, and headers to verify server-side enforcement.',
    icon: 'MousePointerClick',
  },
];

export const checklist = [
  { text: 'Enforce access control on trusted server-side code', checked: false },
  { text: 'Deny access by default, except for public resources', checked: false },
  { text: 'Implement access control once and reuse throughout the application', checked: false },
  { text: 'Enforce record ownership in every data operation', checked: false },
  { text: 'Disable web server directory listing', checked: false },
  { text: 'Ensure file metadata and backup files are not accessible', checked: false },
  { text: 'Log access control failures and alert administrators', checked: false },
  { text: 'Rate-limit API and controller access to minimize mass exploitation', checked: false },
  { text: 'Invalidate session tokens (JWT, stateful) after logout', checked: false },
  { text: 'Use short-lived JWT access tokens to limit attack window', checked: false },
  { text: 'Include functional access control unit and integration tests', checked: false },
  { text: 'Remove or restrict CORS configuration to trusted origins only', checked: false },
];

export const references = [
  {
    title: 'OWASP Top 10: Broken Access Control',
    url: 'https://owasp.org/Top10/A01_2021-Broken_Access_Control/',
    description: 'Official OWASP documentation on A01 Broken Access Control.',
  },
  {
    title: 'OWASP Application Security Verification Standard (ASVS)',
    url: 'https://owasp.org/www-project-application-security-verification-standard/',
    description: 'Comprehensive framework for testing web application security controls.',
  },
  {
    title: 'OWASP Access Control Cheat Sheet',
    url: 'https://cheatsheetseries.owasp.org/cheatsheets/Access_Control_Cheat_Sheet.html',
    description: 'Practical guidelines for implementing secure access control.',
  },
  {
    title: 'OWASP Authorization Testing Guide',
    url: 'https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/05-Authorization_Testing/',
    description: 'Detailed testing procedures for verifying authorization controls.',
  },
  {
    title: 'CWE-284: Improper Access Control',
    url: 'https://cwe.mitre.org/data/definitions/284.html',
    description: 'MITRE Common Weakness Enumeration entry for access control flaws.',
  },
  {
    title: 'NIST Access Control Guidelines (SP 800-162)',
    url: 'https://csrc.nist.gov/publications/detail/sp/800-162/final',
    description: 'NIST guidelines for attribute-based access control definitions and considerations.',
  },
];

export const sidebarSections = [
  { id: 'hero', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'overview', label: 'What Is It?', icon: 'Info' },
  { id: 'attacks', label: 'Attack Examples', icon: 'Swords' },
  { id: 'unsafe', label: 'Unsafe Pattern', icon: 'ShieldAlert' },
  { id: 'secure', label: 'Secure Pattern', icon: 'ShieldCheck' },
  { id: 'best-practices', label: 'Best Practices', icon: 'Award' },
  { id: 'detection', label: 'Detection', icon: 'Radar' },
  { id: 'checklist', label: 'Checklist', icon: 'ListChecks' },
  { id: 'references', label: 'References', icon: 'BookOpen' },
];
