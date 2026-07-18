# =========================================================================
# DeAIf Frontend — Dockerfile (development)
# A separate production Dockerfile (multi-stage build served via nginx)
# will be added in the Deployment phase.
# =========================================================================

FROM node:20-alpine

WORKDIR /app

# Install dependencies first so Docker can cache this layer
COPY package*.json ./
RUN npm install

# Copy the rest of the frontend source code
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
