# 📘 Assignment: Deployment & Docker

## 🎯 Objective

Containerize a Python web application (the FastAPI app from the previous assignment) and prepare it for deployment. Students will learn how to write a `Dockerfile`, use `docker-compose` for local development, and create a CI workflow that builds and pushes the container image.

## 📝 Tasks

### 🛠️ Write a `Dockerfile`

#### Description
Create a production-friendly `Dockerfile` that builds a small, efficient image for the FastAPI app.

#### Requirements

- Use a small base image (e.g., `python:3.11-slim`) and a multi-stage build.
- Install dependencies from `requirements.txt`.
- Expose the application port and run the app with `uvicorn`.

### 🛠️ Add `docker-compose.yml` for local development

#### Description
Create a `docker-compose.yml` that builds and runs the container locally, mapping ports for testing.

#### Requirements

- Service `app` should build from the assignment directory and map a host port to the container port.
- Optionally mount the source code as a volume for live edits.

### 🛠️ CI Workflow to Build & Push

#### Description
Add a GitHub Actions workflow that builds the Docker image and pushes it to GitHub Container Registry (GHCR) or Docker Hub.

#### Requirements

- Workflow should build the image using `docker/build-push-action` and push when code is merged to `main`.
- Document any required repository secrets (e.g., Docker Hub credentials) in the README.

### 🛠️ Optional: Deploy to a Cloud Provider

#### Description
Deploy the built image to a provider like Render, Fly.io, or Heroku.

#### Requirements

- Provide short instructions for deploying to one provider (example: Render).
- Include any environment variables or configuration details needed.

## Run locally

Build and run with Docker Compose:

```bash
docker-compose up --build
```

Open http://localhost:8000/docs to view the FastAPI Swagger UI.

## Example curl commands

Assuming the app is available at `http://localhost:8000` (via `docker-compose` or a cloud URL):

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

## Deploying to Render (quick)

1. Create a new **Web Service** on Render and connect your GitHub repository.
2. Choose **Docker** as the environment and set the Dockerfile path to `assignments/fastapi-rest-api/Dockerfile` (or use the repository root Dockerfile if present).
3. Set the start command to:

```bash
uvicorn starter-code:app --host 0.0.0.0 --port 80
```

4. Set the service port to `80` and any required environment variables in the Render dashboard.
5. Deploy — Render will build the image and start the service.

## Deploying to Fly.io (quick)

1. Install `flyctl`: https://fly.io/docs/hands-on/install-flyctl/
2. From your repo root, run:

```bash
flyctl launch --name my-fastapi-app --org your-org
```

Follow prompts (choose Dockerfile, region, and app name). Ensure `fly.toml` exposes port `80` (the Dockerfile CMD runs on port 80).

3. Deploy:

```bash
flyctl deploy
```

Fly will build and deploy the Docker image. After deployment, visit the assigned URL to access the app.

Notes:

- For both providers you may want to use the image built by the `.github/workflows/build-and-push-image.yml` workflow and reference the container registry image instead of building during deploy.
- Add any required secrets (registry credentials, environment variables) to your provider or GitHub repository settings.
