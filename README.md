# Kanban UI Upgrade — Runnable Project

Recreated from the uploaded 13.7-second video titled **KANBAN UI UPGRADE — HTML | CSS**.

## Video-derived layout
### Basic Kanban UI
- Header: Task Flow
- Search tasks and `+ Add Task`
- Three columns: To Do, In Progress, Done
- Task cards show title, due date, priority and avatar

Visible task names include:
- Design landing page
- Write documentation
- Plan sprint meeting
- Develop login feature
- API integration
- Create test cases
- Fix broken links
- Build UI components
- Setup project repository
- Design database schema

### Premium Kanban UI
- Task Flow brand mark
- Search and Add Task controls
- Four colored columns: To Do, In Progress, Review, Done
- Rounded pastel column surfaces and task cards

## Code visible in the video
The lower JavaScript panel visibly includes this drag-and-drop pattern:
```js
cards.forEach(card => card.draggable = true);
card.addEventListener("dragstart", () => { card.classList.add("dragging"); });
column.addEventListener("dragover", e => { column.classList.add("drop-active"); });
column.addEventListener("drop", e => {
  column.querySelector(".premium-task-list")
    .appendChild(document.querySelector(".premium-task-card.dragging"));
});
```
The video also shows `.premium-column` blocks and `.drop-preview` animation styling. The recording's code text is too small to recover every original line verbatim; the implementation below completes the visible interaction pattern.

## Working features
- Add task dialog with title, due date, priority and status
- Live task search independently for each board
- HTML drag-and-drop between status columns
- Dynamic column counts
- Basic and Premium boards operate independently
- Responsive layout for mobile and desktop
- No framework, npm packages or backend required

## Run
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

This is a front-end demo. Tasks are in-memory and reset on page refresh; no account, database or cloud persistence is connected.
