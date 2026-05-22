# Technology Vision

## North Star

Build an engineering ecosystem where teams can create secure, observable, and scalable products quickly without reinventing operational foundations.

## Strategic Themes

- Golden paths for common product types: APIs, web apps, mobile apps, data jobs, AI services, and event consumers.
- Standardized delivery pipeline with automated checks, deployment promotion, and rollback.
- Strong service ownership with clear SLOs and operational dashboards.
- Platform capabilities that reduce cognitive load: templates, service catalog, CI reusable workflows, secrets, observability, and policy checks.
- Compatibility-first architecture for APIs, schemas, events, and migrations.

## Technology Selection Criteria

Use a technology when it has:

- A clear product need or platform benefit.
- Active maintenance and a healthy ecosystem.
- Security support and patch cadence.
- Operational maturity: monitoring, debugging, scaling, and deployment patterns.
- Internal expertise or a realistic training path.

## Default Platform Bets

- Containers for service packaging.
- Infrastructure as code for cloud resources.
- OpenTelemetry-compatible observability.
- Managed databases and queues unless a self-managed option is justified.
- Language-native package managers with committed lockfiles.

## Platform Management & Roadmap

### Tech Deprecation Process
- **Warning Phase (3 Months)**: Runtimes or frameworks marked as deprecated will trigger warnings during CI builds.
- **Critical Phase (6 Months)**: Security patches only. New services cannot be created using deprecated technologies.
- **End of Life (EOL)**: The platform will no longer support deployment or maintenance. Teams must migrate to the approved tech stack.

### Platform Roadmap
- **Q1-Q2**: Standardize all frontend institutional sites on Vite + React/Nuxt 4 and secure JWT authentication.
- **Q3**: Integrate automated BRDD validation checks directly into the GitHub Actions CI pipeline.
- **Q4**: Consolidate observability metrics under a unified Prometheus & Grafana dashboard with standardized alert thresholds.

