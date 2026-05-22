# Company Engineering Playbook

This repository is the single source of truth for engineering practices, project initialization, architecture decisions, delivery standards, and development templates.

It is designed for backend, frontend, mobile, platform, AI, DevOps, SRE, and QA engineers who need to start, scale, operate, and review production systems.

## How to Use This Playbook

1. Start with [Engineering Principles](docs/overview/engineering-principles.md) and [Tech Vision](docs/overview/tech-vision.md).
2. Use the standards in `docs/standards/` for daily engineering work.
3. Use [BRDD](docs/standards/brdd.md) to turn business requirements into testable behavior before implementation.
4. Pick the relevant architecture guide in `docs/architecture/` before starting a service or application.
5. Bootstrap new projects from `docs/project-bootstrap/` and `templates/`.
6. Record important decisions using [ADR Template](docs/adr/000-template.md).
7. Apply testing, observability, security, and CI/CD guidance before production release.

## Local Development

This repository is intentionally lightweight. The validation script uses only Node.js built-in modules.

```bash
npm test
npm run validate
make test
make serve
```

Local quality checks validate that Markdown files are non-empty and that relative Markdown links point to existing files. Use `make serve` to browse the repository locally at `http://localhost:8080`.

## Maintenance Workflow

1. Create or update documentation in the smallest relevant section.
2. Add examples, checklists, commands, or templates whenever the guidance affects real project work.
3. Link new standards from this README or from a nearby index document.
4. Run `npm test` before opening a pull request.
5. Use the pull request template to document rollout impact, testing, and follow-up TODOs.

## Deployment

The playbook can be deployed as static documentation from the repository root or through a documentation platform such as GitHub Pages, Backstage, MkDocs, Docusaurus, Notion import, or an internal developer portal.

Recommended deployment defaults:

- Run `npm test` in CI before publishing.
- Publish from `main` only.
- Keep generated site artifacts outside the source tree unless the chosen platform requires otherwise.
- Protect `main` with review and CI requirements.
- Add ownership metadata in the internal service catalog or developer portal.

## Repository Map

- `docs/overview`: principles, onboarding, glossary, and long-term engineering direction.
- `docs/standards`: naming, Git, reviews, commits, versioning, and code quality rules.
- `docs/architecture`: backend, frontend, mobile, APIs, distributed systems, resiliency, security, and observability.
- `docs/project-bootstrap`: production bootstrap guides by language and framework.
- `docs/ai`: AI-assisted development, prompt standards, coding-agent guardrails, and AI review workflows.
- `docs/testing`: test strategy by level and risk.
- `docs/infrastructure`: Docker, Kubernetes, Terraform, CI/CD, GitHub Actions, and monitoring.
- `docs/examples`: reference folder structures and project organization models.
- `templates`: starter templates for backend, frontend, mobile, AI, and microservice projects.
- `.github`: pull request and issue templates.

## Engineering Defaults

- Prefer boring, proven technology unless a clear business or operational requirement says otherwise.
- Design for operability from day one: logs, metrics, traces, dashboards, alerts, runbooks, and ownership.
- Automate repeatable work in CI/CD.
- Make security, accessibility, privacy, and resilience part of the normal definition of done.
- Keep architecture decision records for irreversible or high-impact choices.
- Use BRDD for requirement discovery, acceptance criteria, test planning, and delivery traceability.
- Review code for correctness, clarity, tests, maintainability, security, and operational behavior.

## AI Integration Defaults

- Keep [Coding Agent Rules](docs/ai/coding-agent-rules.md) and [Prompt Guidelines](docs/ai/prompt-guidelines.md) close to every project template.
- Ask AI assistants to work from BRDD scenarios, ADRs, existing code patterns, and explicit verification commands.
- Do not provide secrets, customer data, private credentials, or sensitive production logs to unapproved AI tools.
- Require human review for generated code, tests, architecture changes, security logic, and customer-facing behavior.
- Prefer prompts that request small scoped changes, tests, validation commands, and a concise implementation summary.

## Definition of Production Ready

A project is production ready when it has:

- Clear ownership and documented on-call or support expectations.
- Automated linting, formatting, type checks, tests, and build in CI.
- Secure configuration and secret handling.
- Structured logs, metrics, traces, dashboards, and alerts.
- A documented deployment and rollback path.
- A data migration and compatibility strategy where relevant.
- A threat model for externally exposed systems or sensitive data.
- Load and failure-mode testing appropriate to business criticality.
- A current README with local setup, commands, architecture notes, and runbook links.

## DefolTech Engineering Specifics

### Company Engineering Values
- **Quality via BRDD**: Achieve absolute alignment between business requirements, software design, development, and end-to-end verification.
- **Simplicity and Proven Technology**: Avoid over-engineering. Rely on boring, highly scalable, and robust technologies.
- **Transparency and Shared Ownership**: Keep architecture choices recorded (ADRs), maintain transparent repositories, and work as partners.
- **Automation First**: Automate dependency checks, linting, code styles, and deployments through GitHub Actions workflows.

### Approved Tech Radar
- **Frontend**: React + TypeScript (Vite/Next.js/Nuxt).
- **Backend**: Go (Go-fiber, net/http), Node.js (TypeScript, NestJS/Fastify).
- **Databases**: PostgreSQL, Redis (sessions, caching).
- **Protocols & Arch**: Clean Architecture, Modular Monoliths, REST APIs, and gRPC.

### Incident Severity & Support Escalation
- **P1 (Critical)**: Complete outage or major service degradation affecting multiple users.
  - *Action*: Alert Lead Engineer immediately, post to `#incidents` channel. Max resolution target: 2 hours.
- **P2 (High)**: Non-critical service degradation or core feature failure with partial workaround.
  - *Action*: Create ticket, assign within 2 hours. Max resolution target: 8 hours.
- **P3 (Normal)**: Minor usability issues or minor bugs.
  - *Action*: Backlog grooming. Max resolution target: next release cycle.
- **Escalation Contact**: Leonardo de Freitas Oliveira (`defoltech@gmail.com`)

### Default Platforms
- **Cloud Infrastructure**: AWS, Vercel (frontend and edge deployments).
- **CI/CD Platform**: GitHub Actions.
- **Observability**: Prometheus + Grafana, custom structured JSON logging.
- **Identity Provider**: JWT, Auth0 / Clerk.

### Security, Compliance, & Privacy Contact
- Leonardo de Freitas Oliveira (`defoltech@gmail.com`)

