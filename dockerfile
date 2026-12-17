
# 1. Use Node.js base image
FROM node:24-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy package files
COPY package*.json ./

# 4. Install dependencies
RUN npm ci --omit=dev

# 5. Copy application code
COPY . .

# 6. Document the application port
EXPOSE 3000

# 7. Start the application
CMD ["node", "server.js"]
