# Exact docker build and run commands for reference:
# --------------------------------------------------
# Build image:
#   docker build -t weather-intelligence-app .
#
# Run container locally on port 8080:
#   docker run -d -p 8080:80 weather-intelligence-app
#
# Access application in browser:
#   http://localhost:8080

# Stage 1: Build static production files with Node.js
FROM node:20-alpine AS build

WORKDIR /app

# Copy dependency manifestations
COPY package*.json ./

# Install dependencies cleanly
RUN npm ci

# Copy full application source code
COPY . .

# Build application bundle for production
RUN npm run build

# Stage 2: Serve static production assets with Nginx
FROM nginx:alpine

# Remove default Nginx HTML static contents
RUN rm -rf /usr/share/nginx/html/*

# Copy build artifacts from Stage 1 into Nginx web root directory
COPY --from=build /app/dist /usr/share/nginx/html

# Expose HTTP port 80
EXPOSE 80

# Start Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
