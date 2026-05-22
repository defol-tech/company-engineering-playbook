# GitHub Actions

## Standards

- Use least-privilege `permissions`.
- Pin third-party actions by major version at minimum; pin SHA for high-security repositories.
- Cache dependencies carefully using lockfile keys.
- Upload artifacts only when needed.
- Keep secrets in GitHub environments or approved secret managers.

## Example

```yaml
name: ci
on: [pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test
```
