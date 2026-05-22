# Docker

## Rules

- Use small, maintained base images.
- Pin major runtime versions.
- Run as non-root.
- Use multi-stage builds.
- Do not bake secrets into images.
- Add health checks when useful.

## Example

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=build /app/dist ./dist
CMD ["node", "dist/main.js"]
```
