# url-shortener-app

Url Shortener App

This is a front-end application that transforms long urls into short ones and genarates a random alias for the url if ones is not supplied. The aplication interacts with a backend API to conduct CRUD operations.

# Local Development Setup

## Prerequisites

1. Node.js 18 or higher
2. npm or yarn
3. Git
4. Your .NET URL Shortener API running on localhost:8080

## Quick Start

1. **Clone and setup the project:**
   ```bash
   cd c:\Dev\url-shortener-app
   npm install
   ```

````

2. **Configure environment:**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` if your API runs on a different port.

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm test` - Run tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Run ESLint

## Running with Docker

### Development with Docker Compose:

```bash
docker-compose up --build
```

### Production Docker Build:

```bash
npm run docker:build
npm run docker:run
```

## API Integration

The frontend expects the .NET API to be running on `http://localhost:7102` by default. The API should implement the following endpoints:

- `POST /shorten` - Create shortened URL
- `GET /urls` - List all URLs
- `DELETE /{alias}` - Delete URL by alias
- `GET /{alias}` - Redirect to original URL (handled by API)

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # React components
├── hooks/              # Custom React hooks
├── services/           # API service layer
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## Testing

Run the full test suite:

```bash
npm test
```

Run tests in watch mode during development:

```bash
npm run test:watch
```

Generate coverage report:

```bash
npm run test:coverage
```

## Common Issues

1. **API Connection Errors:** Ensure your .NET API is running on the correct port
2. **Build Errors:** Clear `.next` folder and run `npm run build` again
3. **Test Failures:** Run `npm run test:coverage` to see detailed test results

## Production Deployment

1. Build the application:

   ```bash
   npm run build
   ```

2. Start production server:
   ```bash
   npm start
   ```

Or use Docker for containerized deployment.

```

```
````
