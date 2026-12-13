# Taskora Frontend

## Overview

Taskora is a task management web application designed to help individuals organize their responsibilities, manage priorities, and track their productivity in one place.
Users can create and manage tasks, organize them into categories, set priorities and due dates, and monitor their progress through a dashboard.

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
- Vite
- React Router
- Axios
- CSS or CSS Modules

## Features

### Authentication
- User registration and login
- Protected routes
- User logout

### Dashboard
- Overview of total tasks
- Completed and pending task statistics
- Upcoming deadlines
- Task priority overview

### Task Management
- Create new tasks
- View existing tasks
- Edit task details
- Delete tasks
- Update task statuses
- Assign due dates
- Set priority levels: Low, Medium, High, and Urgent

### Task Organization
- Create and manage categories
- Search tasks by title
- Filter tasks by priority, status, and category

### Task Visualization
- **List View:** Display tasks in an organized list
- **Kanban View:** Visualize tasks across To Do, In Progress, and Completed columns
- Switch between both views


## Project Structure

If you have different structure than this then add or remove from it

```text
src/
├── assets/
├── components/
├── context/
├── pages/
├── services/
├── styles/
├── App.jsx
└── main.jsx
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

| Route                       | Page              | Access         |
| --------------------------- | ----------------- | -------------- |
| `/`                         | Home page         | Public         |
| `/register`                 | Registration page | Public         |
| `/login`                    | Login page        | Public         |
| `/products`                 | Product list      | Public         |
| `/products/:productId`      | Product details   | Public         |
| `/products/new`             | Create product    | Authenticated  |
| `/products/:productId/edit` | Edit product      | Owner or admin |
| `*`                         | Not-found page    | Public         |


## User Stories

1. As a user, I want to register for an account so that I can use Taskora.
2. As a user, I want to log in so that I can access my personal tasks.
3. As a user, I want to log out so that my account remains secure.
4. As a user, I want to create tasks so that I can keep track of my responsibilities.
5. As a user, I want to view all my tasks so that I can see what needs to be done.
6. As a user, I want to edit tasks so that I can update their information.
7. As a user, I want to delete tasks so that I can remove tasks I no longer need.
8. As a user, I want to update a task's status so that I can track my progress.
9. As a user, I want to assign priorities to tasks so that I can identify what needs attention first.
10. As a user, I want to create categories so that I can organize my tasks.
11. As a user, I want to search and filter tasks so that I can find specific tasks easily.
12. As a user, I want to switch between List and and Kanban views so that I can organize my tasks in different ways.
13. As a user, I want to view a productivity dashboard so that I can monitor my task progress.
14. As a user, I want to edit my categories so that I can update their names and appearance.
15. As a user, I want to delete categories so that I can remove categories I no longer use.
## Future Enhancements


## Team Members

| Name         | GitHub           |
| ------------ | ---------------- |
| Student Name | [GitHub profile] |
| Student Name | [GitHub profile] |


## Credits