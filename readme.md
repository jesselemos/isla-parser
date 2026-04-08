# Isla Parser

## Overview

This project parses structured plain-text messages to extract patient data (name, date of birth, admitting diagnosis), validates the extracted fields, and returns them as structured JSON.

## Running the project

```bash
npm install
npm test
npm run test:unit
npm run test:integration
npm run dev
```

## Codebase Structure

The application follows a layered architecture with clear separation of concerns:

```
src/
  domain/          # Types and core models (PatientData, PatientName)
  application/
    parsers/       # Raw message parsing (text → segment map)
    services/      # Business logic (extraction, orchestration)
  infrastructure/  # Mock database interaction
  presentation/
    api/           # Express HTTP layer (app, server)
tests/
  unit/            # Unit tests for business logic
  integration/     # Integration tests for the API endpoint
```

### Separation of Concerns

- `messageParser` is responsible only for splitting raw text into a segment map — it has no knowledge of what fields mean
- `extractPatientData` is responsible only for reading fields from the segment map and validating them — it has no knowledge of HTTP or storage
- `processMessage` orchestrates the two steps above, keeping the API layer thin
- `app.ts` handles only HTTP concerns: request/response, status codes, and delegating to the service layer
- `mockDb` isolates storage concerns behind a simple interface, making it easy to swap for a real database later

### Error Handling and Logging

- Errors are thrown with descriptive messages at the point of failure (missing segments, missing fields, invalid DOB format)
- The API layer catches all errors and returns a structured `{ error: message }` JSON response with a 400 status
- In a production system, a logging middleware (e.g. morgan, winston) would be added to the presentation layer, and errors would be logged with request context before responding

### Modularity and Maintainability

- Each module has a single responsibility and can be tested in isolation
- Adding support for a new message format would only require a new parser — the extraction and API layers remain unchanged
- TypeScript interfaces in `domain/types.ts` act as a contract between layers, making refactoring safe

### Scalability and Future Extensions

- The parser currently handles one message at a time; it could be extended to support batch processing or streaming without changing the extraction logic
- The mock database interface (`save`) could be replaced with a real repository (e.g. PostgreSQL via Prisma or Drizzle) by only changing `infrastructure/mockDb.ts`
- Additional segments (e.g. insurance, allergies) could be extracted by extending `extractPatientData` without touching the parser or API
- The API could be extended with authentication middleware, rate limiting, and request validation (e.g. zod) at the presentation layer without affecting business logic
