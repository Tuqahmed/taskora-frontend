# Taskora Frontend

## Overview

Taskora is a task management web application that helps individuals and small teams organize their responsibilities, manage priorities, and track their productivity in one place.

Users can create tasks, organize them into categories, set priorities and due dates, and follow their progress on a dashboard and an insights page. Tasks can be viewed as a paginated list, a drag-and-drop Kanban board, or a monthly calendar, and each task has its own details page. Users can also create team workspaces, invite members, assign tasks, and share a board.

The interface follows a modern, minimal visual direction with a cream, plum, and dusty rose palette, rounded cards, color-coded priorites, smooth animations, a dark mode, and a layout that adapts from phones to desktops.

## Live Application

- **Frontend:** [Deployed frontend](https://taskora-7.netlify.app/)
- **Backend API:** [Deployed Backend](https://taskora-backend-tqt1.onrender.com)
- **Backend Repository:** [Github](https://github.com/Tuqahmed/taskora-backend/)

## Screenshots

### Landing Page
![Landing page](screenshots/landing.bmp)

### Register and Login
![Register page](screenshots/register.bmp)
![Login page](screenshots/login.bmp)

### Dashboard
![Dashboard](screenshots/dashboard.bmp)

### Insights
![Insights](screenshots/insights.bmp)

### Task List
![Task List](screenshots/tasks.bmp)

### Task Details
![Task Details](screenshots/details.bmp)

### Create and Edit Task
![Create Task](screenshots/create.bmp)
![Edit Task](screenshots/edit.bmp)

### Kanban Board
![Kanban Board](screenshots/kanban.bmp)

### Calendar View
![Calendar](screenshots/calendar.bmp)

### Categories
![Categories](screenshots/categories.bmp)

### Team Members
![Team](screenshots/team.bmp)

### Dark Mode
![Dark Mode](screenshots/dark.bmp)

### Mobile View
![Mobile View](screenshots/mobile.bmp)

### Loading Skeletons
![Loading Skeletons](screenshots/skeletons.bmp)



## Technologies Used

- React
- JavaScript
- Vite
- React Router
- Axios
- Lucide React
- React Hot Toast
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

### Insights
- Status chart showing completed, in-progress, and pending tasks
- Priority chart
- Tasks by category in personal mode, or by member in a team workspace
- Tasks completed per week over the last eight weeks

### Task Management
- Create, view, edit, and delete tasks
- Titles, descriptions, and due dates
- Update a task's status directly from the list, the board, or the details page
- Overdue dates highlighted in red

### Task Details
- A full page for each task with its description, badges, and due date
- Hints such as "Due tomorrow" or "Overdue by 3 days"
- Category, or workspace and assignee for team tasks
- Who created the task and who completed it, with dates
- Edit, delete, and quick status change

### Task Priorities
- Four levels: low, medium, high, and urgent
- Color-coded badges across every view

### Categories
- Create custom categories with a color
- Edit and delete categories
- Assign a category to personal tasks

### Task Views
- **List view:** organized task rows with inline status changes and pagination
- **Kanban board:** drag tasks between Pending, In progress, and Completed
- **Calendar view:** a monthly calendar that places tasks on their due dates

### Search and Filtering
- Search tasks by title
- Filter by status, priority, and category
- Combine search and filters together
- Paging returns to the first page whenever the results change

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

### Feedback and Loading States
- Toast notifications for created, updated, moved, and deleted items, and for errors
- Skeleton loaders that match the layout of each page while data loads

### Appearance and Responsiveness
- Dark mode that remembers your choice
- Responsive layout: icon sidebar on tablets and a bottom navigation bar on phones
- Entrance animations, hover effects, and an animated ring and charts


## Project Structure

If you have different structure than this then add or remove from it

```text
frontend/
├── public/
│   ├── icons.svg
│   └── taskora.png
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   └── vite.svg
│   ├── components/
│   │   ├── CategoryCard.jsx
│   │   ├── KanbanBoard.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pagination.jsx
│   │   ├── PriorityBadge.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Skeletons.jsx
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
│   │   ├── Insights.jsx
│   │   ├── Kanban.jsx
│   │   ├── Members.jsx
│   │   ├── TaskDetails.jsx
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
│   │   ├── details.css
│   │   ├── global.css
│   │   ├── insights.css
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

## Folder Responsibilities

- **components/**: reusable pieces of the interface, such as the sidebar, task cards, pagination, skeleton loaders, and the Kanban board.
- **pages/**: one component per screen, connected to a route.
- **context/**: shared app-wide state: the logged-in user and the selected workspace.
- **services/**: all communication with the backend.
- **styles/**: CSS files.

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
| `/insights`           | Charts for the selected workspace    | Logged in |
| `/tasks`              | List view with search and filters    | Logged in |
| `/tasks/new`          | Create a task                        | Logged in |
| `/tasks/:taskId`      | Task details                         | Logged in |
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

- Profile page
- Subtasks
- Recurring tasks
- Notifications and reminders
- Task comments and @mentions
- File attachments
- Activity feed for team workspaces
- Excel, PDF, and CSV export
- Pending workspace invitations with accept and decline
- Online and offline member status


## Credits