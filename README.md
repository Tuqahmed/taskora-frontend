# Taskora Frontend

## Overview

Taskora is a task management web application that helps individuals and small teams organize their responsibilities, manage priorities, and track their productivity in one place.
Users can create tasks, organize them into categories, set priorities and due dates, and follow their progress on a dashboard. Tasks can be viewed as a list, a drag-and-drop Kanban board, or a monthly calendar. Users can also create team workspaces, invite members, assign tasks, and share a board.

## Live Application

- **Frontend:** Deployed frontend
- **Backend API:** Deployed Backend
- **Backend Repository:** Backend Github Repository

## Screenshots

### Home Page


### Feature Page

### Other pages



## Technologies Used

- React
- JavaScript
- Vite
- React Router
- Axios
- Lucide React
- Google Fonts
- CSS

## Features

### Authentication
- Register a new account
- Log in and log out
- Stay logged in after refreshing the page
- Protected pages that redirect visitors to the login page

### Dashboard
- totals for all, panding, in-progress, and completed tasks
- A productivity ring showing the completion rate
- Overdue task count
- Upcoming deadlines for the next seven days

### Task Management
- Create, view, edit, and delete tasks
- Titles, descriptions, and due dates
- Update a task's status directly from the list
- Overdue dates highlighted in red

### Task Priorities
- Four levels: low, medium, high, and urgent
- Color-coded badges across every view

### Categories
- Create custom categories with a color
- Edit and delete categories
- Assign a category to personal tasks

### Task Views
- **List view:** organized task rows with inline status changes
- **Kanban board:** drag tasks between Pending, In progress, and Completed
- **Calendar view:** a monthly calendar that places tasks on their due dates

### Search and Filtering
- Search tasks by title
- Filter by status, priority, and category
- Combine search and filters together

### Team Workspaces
- Create workspaces and switch between Personal and team views
- Invite registered users by email
- Remove members, or leave a workspace
- Rename or delete a workspace (owners only)
- Different permissions for owners and members

### Task Assignment
- Assign tasks to workspace members
- See each task's assignee on the list and the board
- Filter to show only tasks assigned to you

### Appearance
- Dark mode that remembers your choice
- Cream, plum, and dusty rose design with rounded cards


## Project Structure

If you have different structure than this then add or remove from it

```text
frontend/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   └── vite.svg
│   ├── components/
│   │   ├── CategoryCard.jsx
│   │   ├── KanbanBoard.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── PriorityBadge.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── ViewToggle.jsx
│   │   └── WorkspaceSwitcher.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── WorkspaceContext.jsx
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── SigninPage.jsx
│   │   │   └── SignupPage.jsx
│   │   ├── Calendar.jsx
│   │   ├── Categories.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Homepage.jsx
│   │   ├── Kanban.jsx
│   │   ├── Members.jsx
│   │   ├── TaskFormPage.jsx
│   │   └── Tasks.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── categoryService.js
│   │   ├── taskService.js
│   │   ├── useTheme.js
│   │   └── workspaceService.js
│   ├── styles/
│   │   ├── auth.css
│   │   ├── calendar.css
│   │   ├── categories.css
│   │   ├── dashboard.css
│   │   ├── global.css
│   │   ├── kanban.css
│   │   ├── layout.css
│   │   ├── members.css
│   │   ├── taskform.css
│   │   ├── tasks.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Getting Started

### Prerequisites

Install the following before running the project:

- node.js

The backend API has to be working. LINK TO THE BACKEND API

## Installation

### 1. Clone the repository

```bash
git clone FRONTEND_REPOSITORY_URL
cd FRONTEND_REPOSITORY_NAME
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

### 4. Start the development server

```bash
npm run dev
```

Go to:

```text
http://localhost:5173
```


## Application Routes

| Route                 | Description                          | Access    |
|-----------------------|--------------------------------------|-----------|
| `/`                   | Landing page                         | Public    |
| `/sign-in`            | User login                           | Public    |
| `/sign-up`            | User registration                    | Public    |
| `/dashboard`          | Dashboard for the selected workspace | Logged in |
| `/tasks`              | List view with search and filters    | Logged in |
| `/tasks/new`          | Create a task                        | Logged in |
| `/tasks/:taskId/edit` | Edit a task                          | Logged in |
| `/board`              | Kanban board                         | Logged in |
| `/calendar`           | Monthly calendar                     | Logged in |
| `/categories`         | Manage categories                    | Logged in |
| `/members`            | Workspace members and settings       | Logged in |


## User Stories

1. As a visitor, I want to register for an account so that I can use Taskora.
2. As a registered user, I want to log in so that I can access my tasks.
3. As a logged-in user, I want to log out so that my account stays secure.
4. As a user, I want to create tasks so that I can keep track of my responsibilities.
5. As a user, I want to view all my tasks so that I can see what needs to be done.
6. As a user, I want to edit tasks so that I can update their information.
7. As a user, I want to delete tasks so that I can remove tasks I no longer need.
8. As a user, I want to update a task's status so that I can track my progress.
9. As a user, I want to assign priorities to tasks so that I can identify what needs attention first.
10. As a user, I want to set due dates so that I know when tasks are due.
11. As a user, I want to create, edit, and delete categories so that I can organize my tasks.
12. As a user, I want to search and filter tasks so that I can find specific tasks easily.
13. As a user, I want to switch between List, Board, and Calendar views so that I can organize my tasks in different ways.
14. As a user, I want to drag tasks between columns on the board so that I can update their status quickly.
15. As a user, I want a dashboard so that I can monitor my progress and upcoming deadlines.
16. As a user, I want to create a team workspace and switch between it and my personal space so that team and personal tasks stay separate.
17. As a workspace owner, I want to invite registered users by email and remove members so that I can control who is in my team.
18. As a workspace member, I want to leave a workspace so that I can stop being part of it.
19. As a team member, I want to assign tasks to workspace members and filter the tasks assigned to me so that everyone knows who is responsible.
20. As a user, I want to switch to dark mode so that the app is comfortable to use in low light.

## Future Enhancements

- Task details page
- Profile page
- Subtasks
- Recurring tasks
- Notifications and reminders
- Productivity insights with charts
- Export tasks to CSV
- Activity feed for team workspaces
- Pending workspace invitations with accept and decline


## Credits