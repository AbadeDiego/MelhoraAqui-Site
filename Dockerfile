# syntax=docker/dockerfile:1

# ---- Build stage ----------------------------------------------------------
# Bun is the project's package manager (bun.lock). Install + build here.
FROM oven/bun:1 AS build
WORKDIR /app

# Install dependencies first so this layer is cached across source changes.
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Build the app. The Nitro `node-server` preset (set in vite.config.ts) emits
# a self-contained server bundle into /app/.output.
COPY . .
RUN bun run build

# ---- Runtime stage --------------------------------------------------------
# The Nitro node-server output is plain Node ESM and self-contained, so the
# runtime image only needs Node + the .output directory.
FROM node:22-slim AS runtime
WORKDIR /app

ENV NODE_ENV=production
# Nitro's node-server reads these at startup.
ENV HOST=0.0.0.0
ENV PORT=3000

# Run as the unprivileged user that the node image already ships with.
COPY --from=build --chown=node:node /app/.output ./.output
USER node

EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
