# CampusFlow — Student Study Planner

A dependency-free web app for managing coursework, DSA practice, and development goals. Built as an **AI-assisted learning project** to explore practical JavaScript application design.

## What it does

- Create, edit, complete, and delete tasks with categories, priorities, and due dates.
- Search by task or category and filter by completion status.
- View completion progress and tasks due in the next seven days.
- Keep tasks and theme preferences on the device using localStorage.
- Responsive layout with light and dark themes.

## Technologies

HTML5 · CSS Grid and Flexbox · JavaScript ES modules · Browser localStorage · Node.js test runner

## Run locally

Clone the repository, open its directory, then start a local server:

```bash
python -m http.server 8000
```

Visit http://localhost:8000. A local server is needed for JavaScript modules. No installation or npm packages are required.

Run the model unit tests with Node.js:

```bash
node --test model.test.mjs
```

## Architecture

| File | Responsibility |
| --- | --- |
| `index.html` | Semantic UI and task form |
| `styles.css` | Responsive layout and theme |
| `app.mjs` | DOM events, rendering and local storage |
| `model.mjs` | Pure validation, filtering and progress logic |
| `model.test.mjs` | Model unit tests |

## Learning walkthrough

1. Start with the task object and validation function in `model.mjs`.
2. Trace the form submit handler in `app.mjs`.
3. Follow `persist()` and `render()` to understand how state changes reach the UI.
4. Add your own feature (e.g. deadlines on a calendar), then write a test.

This app stores only local browser data. It does not provide account login, synchronization or a server database.
