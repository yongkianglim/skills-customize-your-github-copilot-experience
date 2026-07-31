# 📘 Assignment: Building REST APIs with FastAPI

## 🎯 Objective

Build a small REST API using the FastAPI framework. Students will learn routing, request/response models, validation with Pydantic, and running a development server.

## 📝 Tasks

### 🛠️ Setup & Run

#### Description
Install dependencies and run the FastAPI development server using `uvicorn`.

#### Requirements

- Install dependencies from `requirements.txt`.
- Start the server with `uvicorn starter-code:app --reload`.

### 🛠️ CRUD Endpoints

#### Description
Implement basic CRUD endpoints for a simple `Item` resource (in-memory store is fine).

#### Requirements

- Implement the following endpoints:
  - `GET /items` — list all items
  - `GET /items/{id}` — retrieve a single item
  - `POST /items` — create a new item
  - `PUT /items/{id}` — update an existing item
  - `DELETE /items/{id}` — delete an item
- Use appropriate HTTP status codes and error handling.

### 🛠️ Data Models & Validation

#### Description
Define request and response models using Pydantic to validate input data.

#### Requirements

- Create a Pydantic model `Item` with fields for `id`, `name`, `description` (optional), and `price`.
- Ensure incoming POST/PUT requests are validated and return helpful error messages on invalid input.

### 🛠️ Optional: Manual Tests

#### Description
Manually verify endpoints using `curl`, `httpie`, or the automatic Swagger UI at `/docs`.

#### Requirements

- Demonstrate creating, listing, updating, and deleting items.
- Provide example `curl` commands in the README or a short script.

## Starter Code

See the attached `starter-code.py` for a minimal FastAPI app to get started.

## Example curl commands

Assuming the app is running at http://localhost:8000 (uvicorn default or `docker-compose up`):

- List items:

```bash
curl -s http://localhost:8000/items
```

- Create an item:

```bash
curl -s -X POST http://localhost:8000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Ball","description":"A small ball","price":3.5}'
```

- Get an item:

```bash
curl -s http://localhost:8000/items/1
```

- Update an item:

```bash
curl -s -X PUT http://localhost:8000/items/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Ball","description":"Updated","price":4.0}'
```

- Delete an item:

```bash
curl -s -X DELETE http://localhost:8000/items/1 -i
```

You can also open the interactive API docs at `http://localhost:8000/docs`.
