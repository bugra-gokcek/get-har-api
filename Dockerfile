# Use lightweight Node.js 23 based on Alpine Linux
FROM node:23-alpine

# Set environment to production
ENV NODE_ENV=production

# Create app directory
WORKDIR /app

# Install only production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy the rest of the application
COPY . .

# Expose the port your app runs on
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]
