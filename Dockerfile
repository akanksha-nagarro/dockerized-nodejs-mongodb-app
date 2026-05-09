# Use Node.js 22-slim as base image
FROM node:22-slim
# Set working directory
WORKDIR /app
# Copy package files and install dependencies
COPY app/package*.json ./
RUN npm ci --omit=dev
# Copy application source : COPY <source> <destination>
COPY app .
# Expose application port --doc meta-data
EXPOSE 3000
# Start the application
CMD ["npm", "start"]