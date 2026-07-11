# To-Do Web Application

A responsive, browser-based To-Do application for creating, organizing, and tracking daily tasks. It is built with vanilla JavaScript and stores tasks locally so they remain available after a refresh or browser restart.

## Live Demo

[View the live application](https://andreibarbuceanu.github.io/todo-web-app/)

## Features

- Add new tasks
- Mark tasks as completed
- Delete individual tasks
- Filter tasks by All, Active, or Completed
- Clear all completed tasks
- Persist tasks with `localStorage`
- Responsive design for different screen sizes

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`

## Project Structure

```text
todo-web-app/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## How It Works

Tasks are created through the interface and managed with JavaScript. Each task can be completed or deleted, while filters display all, active, or completed items. The application saves task data in `localStorage`, allowing it to restore tasks when the page is refreshed or reopened.

## Running the Project Locally

```bash
git clone https://github.com/andreibarbuceanu/todo-web-app.git
cd todo-web-app
open index.html
```

## Usage

1. Enter a task and add it to the list.
2. Mark a task as completed when it is finished.
3. Use the All, Active, and Completed filters to view tasks by status.
4. Delete individual tasks or clear all completed tasks when needed.

## Screenshots

![Main interface](screenshots/main-interface.png)

![Completed tasks](screenshots/completed-tasks.png)

## What I Practiced

- Building interactive interfaces with vanilla JavaScript
- Working with DOM events and dynamic task lists
- Managing application state with `localStorage`
- Creating responsive layouts with HTML and CSS

## Possible Future Improvements

- Edit existing tasks
- Add due dates and task priorities
- Add task categories
- Provide a dark mode option

## Author

Alin-Andrei Bărbuceanu

[GitHub](https://github.com/andreibarbuceanu) · [LinkedIn](https://www.linkedin.com/in/alin-andrei-barbuceanu/)
[Repository](https://github.com/andreibarbuceanu/todo-web-app)
