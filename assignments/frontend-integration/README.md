# 📘 Assignment: Frontend Integration (React/Vanilla JS)

## 🎯 Objective

Build a small frontend that consumes the FastAPI backend created earlier. Students will practice making HTTP requests (fetch), rendering data, and wiring CRUD UI actions to API endpoints.

This assignment provides a minimal vanilla-JS frontend (`/frontend/index.html`) so you can run the UI without a build step. Advanced students may reimplement it using React or Vue.

## 📝 Tasks

### 🛠️ List & Create Items

#### Description
Display the list of `Item` resources and allow users to add new items using a form.

#### Requirements

- Use `fetch` to call `GET /items` and `POST /items` on the API.
- Show created items immediately in the UI after successful creation.

### 🛠️ Update & Delete

#### Description
Allow editing an existing item's fields and deleting items from the UI.

#### Requirements

- Use `PUT /items/{id}` to update and `DELETE /items/{id}` to delete.
- Ensure UI updates after successful operations.

### 🛠️ Error Handling & UX

#### Description
Provide user-friendly messages for errors and show loading or disabled states while requests run.

#### Requirements

- Display validation or network errors to the user.
- Disable submit buttons while the request is in progress.

## Run locally

1. Start the backend FastAPI app (example):

```bash
# from repository root
uvicorn assignments/fastapi-rest-api/starter-code:app --reload
```

2. Serve the frontend directory or open the HTML file directly in a browser:

```bash
# Simple Python static server
python3 -m http.server --directory assignments/frontend-integration/frontend 5500
# then open http://localhost:5500
```

## Files provided

- `frontend/index.html` — minimal UI and JavaScript to interact with the API.
- `frontend/app.js` — fetch wrappers and UI logic.
- `frontend/styles.css` — small styles for readability.

## Extension ideas (optional)

- Rebuild the UI with React (Create React App or Vite).
- Add form validation and friendly animations.
- Add authentication and protect create/update/delete actions.