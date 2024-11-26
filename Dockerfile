# # Base image
# FROM node:18-alpine AS base
# WORKDIR /app

# # Install dependencies
# FROM base AS deps
# RUN apk add --no-cache libc6-compat
# COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
# RUN \
#   if [ -f yarn.lock ]; then yarn install --frozen-lockfile --prefer-offline; \
#   elif [ -f package-lock.json ]; then npm ci --prefer-offline; \
#   elif [ -f pnpm-lock.yaml ]; then corepack enable pnpm && pnpm install --frozen-lockfile; \
#   else echo "Lockfile not found." && exit 1; \
#   fi

# # Build the app
# FROM base AS builder
# COPY --from=deps /app/node_modules ./node_modules
# COPY . .
# RUN \
#   if [ -f yarn.lock ]; then yarn build; \
#   elif [ -f package-lock.json ]; then npm run build; \
#   elif [ -f pnpm-lock.yaml ]; then corepack enable pnpm && pnpm run build; \
#   else echo "Lockfile not found." && exit 1; \
#   fi

# # Prepare the final image
# FROM base AS runner

# ENV NODE_ENV=production
# ENV NEXT_TELEMETRY_DISABLED=1

# COPY --from=builder /app/public ./public
# COPY --from=builder /app/.next/standalone ./
# COPY --from=builder /app/.next/static ./.next/static

# # Set permissions and ownership
# RUN addgroup --system --gid 1001 nodejs \
#     && adduser --system --uid 1001 nextjs \
#     && chown -R nextjs:nodejs /app/.next

# USER nextjs

# EXPOSE 3000
# ENV PORT 3000

# # Start the server
# CMD ["node", "server.js"]