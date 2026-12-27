# Security Policy

## Supported Versions

| Version / Branch | Supported |
| --- | --- |
| `main` (latest) | :white_check_mark: |
| Older commits / forks | :x: |

## Reporting a Vulnerability

Please **do not** report security vulnerabilities through public GitHub issues.

Instead, report them responsibly via one of the following channels:

1. **GitHub Private Security Advisories (preferred):**
   [Report a vulnerability](https://github.com/RohitKarra/kube-surge-gate/security/advisories/new)
2. **Email:** `rohitreddy637@gmail.com` with subject `[SECURITY] kube-surge-gate: <brief summary>`

### What to Include
- Description of the vulnerability and potential impact (e.g., IaC misconfiguration, container escape, RBAC escalation, or dependency CVE)
- Minimal reproduction steps or proof-of-concept
- Suggested remediation (if known)

### Response Timeline
- **Acknowledgement:** within 48 hours
- **Triage & Assessment:** within 5 business days
- **Fix & Coordinated Disclosure:** target 14 days for high/critical issues

## Automated Security Controls

This repository runs automated checks on every push, pull request, and weekly schedule:
- **CodeQL SAST** (`python`, `javascript-typescript`, `actions`)
- **Trivy** filesystem, Dockerfile, CDK, and Kubernetes misconfiguration/vulnerability scanning (SARIF uploaded to GitHub Security)
- **Gitleaks** secret scanning
- **Dependency Review & Dependabot** automated dependency and security alerts
