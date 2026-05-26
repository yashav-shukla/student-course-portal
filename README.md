

<h1 align="center">
  Student & Course Portal API banner
</h1>


## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Example Requests](#example-requests)
- [Images](#images)
- [Interview Talking Points](#interview-talking-points)
- [Production Roadmap](#production-roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

The **Student & Course Portal API** exposes read-only endpoints to list and fetch students and courses. Data is held in memory for fast local development and clear demonstration of routing, middleware, and modular Express design.

| Concern   | Current approach              |
|-----------|-------------------------------|
| Runtime   | Node.js + Express 5           |
| Data      | In-memory arrays (demo)       |
| API style | REST, plain-text responses    |
| Port      | `3000` (default)              |

---

## Features

- Modular routing with Express `Router`
- Separate route modules for **students** and **courses**
- Resource lookup by ID with not-found handling
- Global **404** handler for unknown routes
- Simple, interview-friendly codebase

---

## Tech Stack

| Layer       | Technology  |
|------------|-------------|
| Runtime    | Node.js     |
| Framework  | Express 5.x |
| API        | REST        |
| Package mgr| npm         |

---

## Architecture

```mermaid
flowchart TB
    Client[HTTP Client / Browser / Postman]
    Server[server.js - Express App]
    Students[/students - students.js]
    Courses[/courses - courses.js]
    DataS[(In-memory students)]
    DataC[(In-memory courses)]

    Client -->|GET /| Server
    Client -->|GET /students| Students
    Client -->|GET /students/:id| Students
    Client -->|GET /courses| Courses
    Client -->|GET /courses/:id| Courses

    Server --> Students
    Server --> Courses
    Students --> DataS
    Courses --> DataC
```

**Request flow:** Client → Express app → mounted router → handler → in-memory data → response.

---

## Project Structure

```
student-course-portal/
├── server.js              # App entry, route mounting, 404 handler
├── routes/
│   ├── students.js        # Student list & get-by-id
│   └── courses.js         # Course list & get-by-id
├── docs/
│   └── images/            # README screenshots & banner
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **18+**
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/yashavshukla/student-course-portal.git
cd student-course-portal
npm install
```

### Run the server

```bash
node server.js
```

Expected console output:

```
Server is running on port 3000
```

Base URL: `http://localhost:3000`

> **Tip:** Add `"start": "node server.js"` to `package.json` scripts, then run `npm start`.

---

## API Reference

### Root

| Method | Endpoint | Description         |
|--------|----------|---------------------|
| GET    | `/`      | API welcome message |

### Students

| Method | Endpoint        | Description                   |
|--------|-----------------|-------------------------------|
| GET    | `/students`     | List all student names        |
| GET    | `/students/:id` | Get one student by numeric ID |

**Sample data:** Alice (1), Bob (2), Charlie (3)

### Courses

| Method | Endpoint       | Description                    |
|--------|----------------|--------------------------------|
| GET    | `/courses`     | List all course names          |
| GET    | `/courses/:id` | Get one course by numeric ID   |

**Sample data:** Frontend (1), Backend (2)

### Error handling

| Situation          | Response                    |
|--------------------|-----------------------------|
| Unknown route      | `404` — `Route not found`   |
| Invalid student ID | `200` — `Student not found` |
| Invalid course ID  | `200` — `Course not found`  |

---

## Example Requests

```bash
curl http://localhost:3000/
curl http://localhost:3000/students
curl http://localhost:3000/students/1
curl http://localhost:3000/courses
curl http://localhost:3000/courses/2
```

**Example responses:**

```
Welcome to the Student &  Course Portal Api!
Students: Alice, Bob, Charlie
Student: Alice
Courses: Frontend, Backend
Course: Backend, Description: Node.js, Express, MongoDB
```

---

## Images

Screenshots for the API (stored in [`images/`](images/)).

### Banner

<p align="center">
  <img src="images/SS1.png" alt="Student & Course Portal API banner" width="800" />
</p>

### API responses

| Endpoint | Preview |
|----------|---------|
| `GET /` | ![GET /](images/SS2.png) |
| `GET /students` | ![GET /students](images/SS3.png) |
| `GET /courses/1` | ![GET /courses/1](images/SS4.png) |

<p align="center">
  <img src="images/SS2.png" alt="GET / welcome response" width="48%" />
  &nbsp;
  <img src="images/SS3.png" alt="GET /students response" width="48%" />
</p>

<p align="center">
  <img src="images/SS4.png" alt="GET /courses/1 response" width="70%" />
</p>



### API responses (placeholders)

| Endpoint | Preview |
|----------|---------|
| `GET /` | ![GET /](docs/images/api-root.svg) |
| `GET /students` | ![GET /students](docs/images/students-list.svg) |
| `GET /courses/1` | ![GET /courses/1](docs/images/course-detail.svg) |

<p align="center">
  <img src="docs/images/api-root.svg" alt="GET / welcome response" width="48%" />
  &nbsp;
  <img src="docs/images/students-list.svg" alt="GET /students response" width="48%" />
</p>

<p align="center">
  <img src="docs/images/course-detail.svg" alt="GET /courses/1 response" width="70%" />
</p>

### Replacing placeholders

1. Run the server: `node server.js`
2. Capture screenshots (browser or Postman) for `/`, `/students`, and `/courses/1`
3. Save as `banner.png`, `api-root.png`, `students-list.png`, `course-detail.png` in `docs/images/`
4. Update image paths in this README from `.svg` to `.png`

---

## Interview Talking Points

1. **Express routing** — `app.use('/students', studentsRouter)` keeps `server.js` thin.
2. **REST design** — Resource URLs and ID-based reads (`/:id`).
3. **Separation of concerns** — One router per domain; demo data colocated with handlers.
4. **Error handling** — Global 404 middleware; per-resource not-found in handlers.
5. **Trade-offs** — In-memory data is simple but not persistent; plain text vs JSON.
6. **Production next steps** — JSON responses, proper status codes, database, tests, env config.

**Sample answer:** *“I structured the API with Express routers per resource. It uses in-memory data for clarity; in production I’d add persistence, JSON responses with correct HTTP status codes, and integration tests.”*

---

## Production Roadmap

- [ ] Return **JSON** with consistent response shape
- [ ] Use **404** for missing resources
- [ ] Add **MongoDB/PostgreSQL**
- [ ] **Environment variables** (`PORT`, `NODE_ENV`)
- [ ] **Input validation**
- [ ] **Tests** (Jest + Supertest)
- [ ] **OpenAPI/Swagger**
- [ ] **Docker** + CI (GitHub Actions)
- [ ] **Health check** (`GET /health`)

---

## Contributing

1. Fork [yashavshukla/student-course-portal](https://github.com/yashavshukla/student-course-portal)
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit and push
4. Open a Pull Request

---

## License

Licensed under the **ISC License** — see [package.json](package.json).

---

<p align="center">
  <a href="https://github.com/yashavshukla">@yashavshukla</a> · Built with Node.js & Express
</p>
