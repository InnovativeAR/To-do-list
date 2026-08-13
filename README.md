# ✅ To-Do List App

A simple, browser-based **To-Do List application** built with vanilla HTML, CSS, and JavaScript — using `localStorage` for persistence so tasks survive a page refresh. No frameworks, no backend, just the fundamentals.

The repo contains two versions, showing the progression from a single-file build to a cleaner, separated-file structure:

| File(s) | Description |
|---|---|
| `todo.html` | Single-file version — HTML, CSS, and JS all in one file. Includes due dates and a status filter (All / Pending / Completed). |
| `ToDoApp.html` + `todostyle.css` + `todojs.js` | Separated version — same core idea split into standard HTML/CSS/JS files, with a custom checked/unchecked icon-based UI. |

---

## ✨ Features

### `todo.html` (single-file version)
- **Add tasks** with a required due date
- **Mark complete / undo** — strikes through and greys out completed tasks
- **Delete tasks**
- **Filter tasks** — All, Pending, Completed (with active-state highlighting on the filter buttons)
- **Persistent storage** — tasks (text, completed state, date) saved to and restored from `localStorage` as JSON on every change

### `ToDoApp.html` / `todojs.js` / `todostyle.css` (separated version)
- **Add tasks** via input + button
- **Toggle complete** by clicking directly on the task (adds a `checked` class with custom icon swap)
- **Delete tasks** via a delete button on each item
- **Persistent storage** — saves the task list's raw HTML to `localStorage` and reloads it on page load
- **Custom styling** — rounded card layout, custom checked/unchecked circle icons, hover animations

---

## 🗂️ How Persistence Works

Both versions use the browser's `localStorage` — no server or database required.

**`todo.html`** stores tasks as a structured JSON array:
```js
[
  { text: "Buy groceries", completed: false, date: "2026-08-15" },
  { text: "Finish report", completed: true, date: "2026-08-10" }
]
```
On load, `loadTasks()` parses this array and rebuilds each list item. On any change (add, complete, delete), `saveTasksToLocalStorage()` re-serializes the current DOM state back into `localStorage`.

**`todojs.js`** takes a simpler approach — it saves the task list's `innerHTML` directly as a string and restores it wholesale on load:
```js
localStorage.setItem("data", taskList.innerHTML);
...
taskList.innerHTML = localStorage.getItem("data");
```
This is less structured but demonstrates a lighter-weight persistence pattern.

---

## 🚀 Getting Started

No build step or dependencies — just open the file in a browser.

### Single-file version
```bash
open todo.html      # macOS
start todo.html      # Windows
```

### Separated version
```bash
open ToDoApp.html
```
Make sure `todostyle.css` and `todojs.js` stay in the same directory as `ToDoApp.html` (relative paths are used). The separated version also expects `checked.png` and `unchecked.png` icon files for the custom checkbox styling — add these to the repo if not already present.

---

## 🖥️ Running in VS Code

1. Open the project folder in VS Code (**File → Open Folder**), making sure all related files (`ToDoApp.html`, `todostyle.css`, `todojs.js`) stay together.
2. Install the **Live Server** extension (search for it by *Ritwick Dey* in the Extensions panel).
3. Right-click `todo.html` or `ToDoApp.html` in the file explorer and choose **"Open with Live Server"**.
4. It'll open automatically in your browser at an address like `http://127.0.0.1:5500/todo.html`, and auto-refresh on every save.

> Alternatively, you can just double-click the `.html` file to open it directly in a browser — `localStorage` still works fine that way for this app.

---

## 🧠 What This Project Practices

- DOM manipulation: creating, appending, and removing elements dynamically
- Event handling: click listeners, event delegation (`taskList.addEventListener`), `stopPropagation`
- Browser storage: `localStorage.setItem` / `getItem`, JSON serialization vs. raw HTML persistence
- Basic state/UI patterns: filtering, toggling classes, active-button states
- CSS styling: flexbox layouts, hover transitions, custom icon-based checkboxes, responsive card design

---

## 📌 Possible Next Steps

- Merge both versions into a single, well-structured app (JSON-based storage + separated files)
- Add task editing (currently tasks can only be added/deleted, not edited in place)
- Add due-date sorting or overdue-task highlighting
- Replace `localStorage` with `IndexedDB` or a backend for multi-device sync
- Add the missing `checked.png` / `unchecked.png` assets to the repo, or replace with inline SVG/CSS icons for portability
