# Task Dashboard (Full-Stack CRUD App)

This task dashboard was built for Task 3 of the Progree Full Stack Development internship. The frontend talks to a Node.js and Express backend using `async/await` fetch calls, and tasks stay saved in a local SQLite database.

## What It Does
* Adds new tasks and updates the task count at the top.
* Loads all saved tasks from SQLite when you open or refresh the page.
* Marks tasks as finished with a checkbox and renames them using the Edit button.
* Deletes tasks from the screen and from the database.

## Tools Used
* Frontend: HTML5, CSS3, JavaScript (`fetch` with `async/await`)
* Backend: Node.js, Express, CORS
* Database: SQLite (`sqlite3`), stored locally in `tasks.db`

## Main Files
* `server.js` (backend API and database setup)
* `public/index.html`, `public/style.css`, and `public/app.js` (frontend pages and logic)
* `package.json` and `package-lock.json` (project packages)
* `.gitignore` (keeps `node_modules/` and `tasks.db` off GitHub)

## How to Run It
1. Clone this repository with `git clone https://github.com/mskb2005/progree-task-dashboard.git`
2. Go into the folder with `cd progree-task-dashboard`
3. Install packages by running `npm install`
4. If npm blocks the `sqlite3` setup script, run `npm install-scripts approve sqlite3`
5. Start the server by running `node server.js`
6. Open `http://localhost:3000` in your browser. The app creates `tasks.db` automatically on the first run.

## API Routes
| Method | Route | What It Does |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Gets all tasks, newest first |
| `POST` | `/api/tasks` | Creates a new task from a JSON `title` |
| `PUT` | `/api/tasks/:id` | Updates a task's `title` and `completed` state |
| `DELETE` | `/api/tasks/:id` | Deletes a task by its ID |

## Author
* Muhammadh Shakeeb
* GitHub: https://github.com/mskb2005
* LinkedIn: https://www.linkedin.com/in/mskb2005