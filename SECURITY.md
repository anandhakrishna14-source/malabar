# Security notes

This project is a front-end/local prototype. It includes stronger browser security headers when served with `server.js`, but it is **not** a substitute for a production backend.

## What is included
- Content Security Policy
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- Referrer-Policy
- Permissions-Policy
- Same-origin isolation headers
- No source maps
- No payment credentials in the frontend
- Optional server-side admin session endpoints using HttpOnly cookies
- Static path traversal protection in `server.js`

## Important limitation
A browser must receive HTML, CSS and JavaScript in order to render a website. Therefore no normal website can make its client-side code completely invisible in Chrome DevTools/Inspect. Minification/obfuscation can make code harder to read, but it is not a security boundary.

For production, keep all admin authentication, database operations, availability, pricing rules, payment keys and WhatsApp/business secrets on a server. Deploy behind HTTPS and use a real database with authorization and audit logging.

## Optional server admin environment
Set these before starting Node:

PowerShell:

```powershell
$env:ADMIN_EMAIL="your-admin@example.com"
$env:ADMIN_PASSWORD="use-a-long-random-password"
node server.js
```

The existing visual admin panel is still a local prototype and should not be treated as a production admin console until its data operations are moved behind authenticated server APIs.
