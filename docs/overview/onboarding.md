# Engineering Onboarding

## First Week

- Get access to source control, CI/CD, artifact registry, cloud console, observability, incident tooling, ticketing, and documentation.
- Run at least one service locally using its README.
- Pair with a teammate on one code review and one deployment.
- Read engineering principles, Git workflow, code review standards, security guidance, and incident process.
- Read the BRDD standard and review one feature brief or acceptance scenario from the team backlog.

## First 30 Days

- Ship a small production change with tests and observability.
- Create or update one ADR for a meaningful technical decision.
- Join an on-call shadow rotation where applicable.
- Learn the team's dashboards, alerts, runbooks, and dependencies.

## Local Environment Checklist

- Runtime version manager installed.
- Package manager installed and authenticated.
- Container runtime installed.
- Cloud CLI configured with least-privilege access.
- Secrets access configured through approved tooling.
- Editor formatting and linting configured.

## New Project Checklist

- Choose a bootstrap guide from `docs/project-bootstrap/`.
- Create a BRDD feature brief for the first meaningful workflow.
- Create README, ADR folder, CI pipeline, dependency lockfile, and ownership metadata.
- Add health checks, structured logging, metrics, traces, and test strategy.
- Register service in the service catalog.

## DefolTech Internal Resources

### Access Requests
- **Code & Repositories**: Access is managed through GitHub organization (`defol-tech`). Contact the team lead for invitations.
- **Cloud & Infrastructure**: AWS Console access is configured via IAM Identity Center (SSO). Request access from Leonardo de Freitas Oliveira.
- **Observability & Analytics**: Vercel Dashboard and Prometheus/Grafana access.

### Communication & Support
- **Main Chat**: DefolTech Internal Discord Server.
- **Channels**:
  - `#engineering`: Technical discussions, architecture reviews, and general development support.
  - `#announcements`: High-level company announcements and platform releases.
  - `#incidents`: P1/P2 production alert notifications and resolution coordination.

