
# # -------------------------
# Stage 1 — Build Next.js
# -------------------------
FROM node:22-alpine AS builder
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy source code
COPY . .

# Build Next.js
RUN npm run build

# -------------------------
# Stage 2 — Production Image
# -------------------------
FROM node:22-alpine
WORKDIR /app

# Install only production dependencies
COPY package*.json ./
RUN npm install --production --legacy-peer-deps

# Copy Next.js build output
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Expose port 80
ENV PORT=80
EXPOSE 80

# Start Next.js in production mode
CMD ["npm", "start", "--", "-p", "80"]

