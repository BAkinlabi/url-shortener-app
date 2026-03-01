### Development ####

# Use the latest Node.js image
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies separately to leverage caching
RUN npm install

# Copy the rest of the project files
COPY . .

# Expose Next.js default port
EXPOSE 3000

# Start the development server
CMD ["npm", "run", "dev"]


### Production #####

# Use an official Node.js runtime as the base image
# FROM node:18-alpine AS builder

# Set the working directory
# WORKDIR /app

# Copy package.json and package-lock.json before installing dependencies
# COPY package.json package-lock.json ./

# Install dependencies
# RUN npm install

# Copy the rest of the application
# COPY . .

# Build the Next.js application
# RUN npm run build

# Use a minimal base image to serve the built app
# FROM node:18-alpine AS runner

# WORKDIR /app

# Copy the built files from the builder stage
# COPY --from=builder /app ./

# Expose the Next.js default port
# EXPOSE 3000

# Start the application
# CMD ["npm", "start"]
