# PlaceTrack — Java Placement Tracker

A personal job-search workspace for organizing applications, tracking interview progress and scheduling follow-ups. Version 2 rebuilds the original MERN project using **Java 21, Spring Boot, MySQL and vanilla HTML/CSS/JavaScript**. The previous implementation remains available in the repository's Git history (commit `7e374fb`).

## Features

- Sign up, sign in and sign out with Spring Security, BCrypt password hashes and server-side sessions.
- Create, edit, search, filter and delete applications; track Applied, OA, Interview, Offer and Rejected.
- Kanban status drag-and-drop plus an accessible status selector and list view.
- Status analytics with totals and distribution bars; CSV export and browser Print / Save as PDF.
- Link reminders to individual applications, track overdue items and mark them done.
- Per-account ownership checks, request validation, CSRF protection and CSV formula-injection protection.

## Architecture

```mermaid
flowchart LR
  B["HTML / CSS / JS browser"] -->|"JSON REST + session cookie"| S["Spring Security"]
  S --> C["REST controllers"]
  C --> R["Spring Data JPA repositories"]
  R --> D[("MySQL 8")]
```

| Layer | Tools |
| --- | --- |
| Frontend | HTML5, CSS3, JavaScript (Fetch API) |
| Backend | Java 21, Spring Boot 3.5, Spring MVC |
| Persistence | Spring Data JPA / Hibernate, MySQL 8 |
| Security | Spring Security, BCrypt, session auth, CSRF |
| Testing | JUnit, MockMvc, H2, MySQL CI |
| Build | Maven, GitHub Actions |

## Run locally

Prerequisites: Java 21, Maven 3.9+, MySQL 8 (or Docker Compose).

**Option A — existing MySQL:** create a `placetrack` schema and a dedicated local user with access to that schema. Set `DB_USER`, `DB_PASSWORD` and optionally `DB_URL` (default: `jdbc:mysql://localhost:3306/placetrack`).

**Option B — Docker Compose:** start a local MySQL container. Set a local development password first (do not commit it).

Linux / macOS:

```bash
export DB_PASSWORD='replace-with-your-local-password'
docker compose up -d --wait
mvn spring-boot:run
```

Windows PowerShell:

```powershell
$env:DB_PASSWORD = "replace-with-your-local-password"
docker compose up -d --wait
mvn spring-boot:run
```

Open **http://127.0.0.1:8080**, create an account and add your own applications. No seeded credentials or personal data are included. For local MySQL authentication issues, use TLS or consult MySQL's connector documentation; never disable TLS for a remote production database.

## Project structure

```
src/main/java/com/placetrack/
  PlaceTrackApplication.java   # Application entry point
  SecurityConfig.java          # Login, sessions, CSRF
  AuthController.java          # Signup and profile
  Account.java                 # Account entity
  Job.java                     # Application entity
  Reminder.java                # Reminder entity
  Repositories.java            # Spring Data queries
  JobController.java           # Application CRUD, stats, CSV
  ReminderController.java      # Reminder CRUD
  ApiErrors.java               # Error responses
src/main/resources/
  static/                      # HTML, CSS, vanilla JS
  application.properties       # Environment-based configuration
src/test/java/com/placetrack/   # Integration tests
```

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /api/auth/csrf | Obtain CSRF token |
| POST | /api/auth/signup | Create account |
| POST | /api/auth/login | Form login |
| POST | /api/auth/logout | End session |
| GET | /api/auth/me | Profile |
| GET, POST | /api/applications | List and create |
| GET, PUT, DELETE | /api/applications/{id} | Read, update, delete |
| PATCH | /api/applications/{id}/status | Move status |
| GET | /api/applications/stats | Per-user counts |
| GET | /api/applications/export/csv | Download CSV |
| GET, POST | /api/reminders | List and create |
| PUT, DELETE | /api/reminders/{id} | Update and delete |
| PATCH | /api/reminders/{id}/complete | Toggle completion |

All mutations require a CSRF token and all application/reminder operations require authentication. The app serves the frontend and API from the same origin.

## Tests

```bash
mvn test
```

Integration tests exercise the HTTP endpoints including authentication, CSRF checks, cross-account isolation, invalid input, status changes, export and linked-reminder cleanup. H2 is used by default; GitHub Actions is configured to repeat the suite on a dedicated disposable MySQL test database. Never point the tests at a real database: they recreate their schema.

## Scope and migration notes

- This is an educational/local prototype, not a hosted production service. Reminders are in-app, not email or push notifications. PDF uses browser print.
- Existing MongoDB records are **not** automatically migrated; the new MySQL schema starts empty. Keep original data backups.
- For production, configure HTTPS and secure cookies, migration tooling, database privileges, monitoring and authentication abuse protections.
- The Java migration was AI-assisted. Review the source and run the app before presenting it as a portfolio project. Suggested learning exercise: implement date-range filters using Spring Data query methods and write the accompanying tests.
