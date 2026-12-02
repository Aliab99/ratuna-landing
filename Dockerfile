# syntax=docker/dockerfile:1.7

# ==============================================================================
# Ratuna Web — Production Multi-Stage Dockerfile (Next.js 15 Standalone)
# ==============================================================================
ARG NODE_VERSION=22-alpine

# ------------------------------------------------------------------------------
# Stage 1: Base Node.js runtime with Alpine compatibility libraries
# ------------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS base
WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

# libc6-compat is required by Next.js SWC and native image modules on Alpine
RUN apk add --no-cache libc6-compat

# ------------------------------------------------------------------------------
# Stage 2: Dependency installation (lockfile-aware + BuildKit cache mount)
# ------------------------------------------------------------------------------
FROM base AS deps

COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./

RUN --mount=type=cache,target=/root/.npm \
    --mount=type=cache,target=/root/.local/share/pnpm/store \
    --mount=type=cache,target=/usr/local/share/.cache/yarn \
    if [ -f yarn.lock ]; then \
      yarn --frozen-lockfile; \
    elif [ -f package-lock.json ]; then \
      npm ci --no-audit --no-fund; \
    elif [ -f pnpm-lock.yaml ]; then \
      corepack enable pnpm && pnpm install --frozen-lockfile; \
    else \
      npm install --no-audit --no-fund; \
    fi

# ------------------------------------------------------------------------------
# Stage 3: Development target (used with docker-compose.dev.yml)
# ------------------------------------------------------------------------------
FROM base AS dev

ENV NODE_ENV=development
ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

COPY --from=deps /app/node_modules ./node_modules
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0", "--port", "3000"]

# ------------------------------------------------------------------------------
# Stage 4: Production build (Next.js standalone output)
# ------------------------------------------------------------------------------
FROM base AS builder

ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Reuse Next.js build cache across Docker builds while producing fresh standalone output
RUN --mount=type=cache,target=/app/.next/cache \
    npm run build

# ------------------------------------------------------------------------------
# Stage 5: Hardened minimal production runner
# ------------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS runner
WORKDIR /app

LABEL org.opencontainers.image.title="Ratuna Web" \
      org.opencontainers.image.description="Ratuna AI Legal Assistant marketing & product site (Next.js 15 Standalone)" \
      org.opencontainers.image.vendor="Ratuna"

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

# dumb-init handles PID 1 signal forwarding (SIGTERM/SIGINT) and zombie reaping
# libc6-compat ensures sharp/musl runtime compatibility on Alpine
RUN apk add --no-cache dumb-init libc6-compat \
    && addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 --ingroup nodejs nextjs

# Copy public assets and standalone server bundle with strict ownership
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Pre-create writable cache directory so mounted volumes inherit nextjs:nodejs ownership
RUN mkdir -p /app/.next/cache/images /app/.next/cache/fetch-cache \
    && chown -R nextjs:nodejs /app/.next/cache

USER nextjs

EXPOSE 3000

# Native Node 22 fetch healthcheck (no curl/wget needed in production image)
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "server.js"]
