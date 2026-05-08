FROM node:22-slim

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Copy the generated admin SDK (it's a file: dependency)
COPY src/dataconnect-admin-generated/ ./src/dataconnect-admin-generated/

# Install production dependencies only
RUN npm ci --omit=dev

# Copy server code
COPY server/ ./server/

# On Cloud Run, Firebase Admin uses default credentials (no service-account.json needed)

# Cloud Run sets PORT (usually 8080)
ENV PORT=8080
EXPOSE 8080

CMD ["npx", "tsx", "server/index.ts"]
