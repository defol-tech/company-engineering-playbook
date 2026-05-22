# CI/CD

## CI Requirements

- Install from lockfiles.
- Lint, format check, type check, test, build.
- Scan dependencies and container images.
- Upload test reports and coverage where useful.
- Validate documentation links, templates, ADRs, and BRDD briefs for repositories that use this playbook.

## CD Requirements

- Deploy immutable artifacts.
- Promote the same artifact across environments.
- Support rollback or forward-fix.
- Record deployment metadata.
- Notify owners on failed deployments.
- Publish documentation only after validation passes.

## Release Controls

Use feature flags, canary, blue-green, or progressive rollout for risky changes.

## Playbook CI

For this documentation repository, CI should run:

```bash
npm test
```

The default validation checks that Markdown files are non-empty and local Markdown links resolve. Teams may add markdown linting, Vale, spell checks, or generated-site builds when those tools are adopted.

## Deployment Targets

Recommended static documentation targets:

- GitHub Pages for lightweight internal access.
- Backstage TechDocs for developer portal integration.
- MkDocs or Docusaurus for richer navigation and search.
- Internal object storage plus CDN for controlled enterprise hosting.

## Deployment Checklist

- CI validation passes.
- Navigation links work.
- Sensitive internal-only content is protected.
- Ownership and support channel are visible.
- Release notes call out new standards or breaking process changes.
