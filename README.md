# Task Master – Documentation

## Overview

**Task Master** is a MERN-based productivity web app that helps users efficiently manage and organize their daily tasks.
It includes features like task creation, updates, reminders, and a fully responsive calendar interface.

Users can:

- Create, edit, and delete tasks
- View tasks visually in a calendar
- Set reminders for important tasks
- Receive reminder emails automatically before the task start time
- Toggle reminders on or off per task

---

## Features

### Task Management

- Create, edit, and delete tasks
- Each task includes: title, description, priority, due date, and reminder option
- Automatically refreshes task list after changes (no manual reload)

### Calendar View

- Integrated **FullCalendar** for a clean visual layout
- Click a date to create a new task
- Click an existing event to edit the task
- Priority-based event color coding:

  - High → Red
  - Medium → Amber
  - Low → Green

### Reminder System

- Option to **enable or disable reminders** per task
- Automatically triggers an **email reminder** one hour after the task’s start time
- Uses simple JavaScript **`setInterval()`** on the backend to periodically check for upcoming reminders

### Email Notifications

- Uses **Nodemailer** to send emails through Gmail
- Sends reminder emails one hour after the task’s start time if reminders are enabled

### Authentication

- Secure login and signup system using JWT
- Passwords hashed with **bcrypt**
- Protected routes to ensure only logged-in users can access their tasks

### Responsive Design

- Optimized layout for all devices
- Mobile sidebar and modals for task management
- Floating “Add Task” button on small screens

---

## Setup Guide

### Backend Setup

1. Navigate to the backend folder and install dependencies:

   ```bash
   cd backend
   npm install
   ```

2. Configure `.env` file:

   ```env
   PORT=8000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   EMAIL_USERNAME=your_email@gmail.com
   EMAIL_PASSWORD=your_app_password
   ```

3. Start the server:

   ```bash
   npm run dev
   ```

4. Backend automatically runs a **setInterval** to check for reminders every few minutes.

---

### Frontend Setup

1. Navigate to the frontend folder and install dependencies:

   ```bash
   cd frontend
   npm install
   ```

2. Set your backend API URL:

   ```js
   // src/api/tasks.js
   const API_URL = 'http://localhost:8000/api';
   ```

3. Run the app:

   ```bash
   npm run dev
   ```

---

## Authentication Flow

1. **Signup:** User registers → password is hashed → stored in DB
2. **Login:** User logs in → backend generates JWT → frontend stores token
3. **Protected Routes:** Backend verifies JWT before accessing task data

---

## Key Highlights

- JWT authentication for secure access
- Calendar-integrated task management
- Email reminder system using `setInterval`
- Fully responsive interface for mobile and desktop

---

## Documentation

[WordDocumnet](./TaskMaster_Documentation.docx)

## Screenshots

![dashboard](./images/dashboard.png)
![allTasks](./images/all-tasks.png)
![createForm](./images/create-form.png)
![updateForm](./images/update-form.png)
![emptyPage](./images/empty-page.png)
