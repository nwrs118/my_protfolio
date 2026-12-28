# Security Policy

## Reporting a Vulnerability

If you discover a security issue in this portfolio, please report it privately by email rather than opening a public issue:

- **Email**: `boukarayanawress@gmail.com`

Please include a brief description and steps to reproduce so the issue can be reviewed and resolved quickly.

## Security Practices

- Static client-side architecture (no backend database or server-side secrets stored in the repository)
- Zero hardcoded API keys or credentials
- Strict external link isolation (`rel="noopener noreferrer"`)
- Safe React rendering and input length validation on forms
- Production HTTP security headers configured in `public/_headers` (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)
- Automated dependency auditing (`bun audit`) and TypeScript verification prior to deployment
