# The site is static: it is built to plain files, and a web server hands them
# out. GitHub Pages does the same from .github/workflows/deploy.yml; this
# image is for hosting it yourself.
#
# The download pages list Faro's releases, and the docs pages show its
# documents, as they were when the image was built. Build it again to pick up
# a new release or a changed document.

# Build stage
FROM node:22-alpine AS builder
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* .npmrc ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the site. This asks GitHub for the list of releases and the docs.
RUN npm run build

# Serving stage
FROM nginx:1-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/build /usr/share/nginx/html

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:3000/ || exit 1
