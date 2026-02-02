# Clinic Web App

## Project Overview

Clinic Web App is a full-stack web application developed as part of the **Advanced Databases (NoSQL)** course.
The main goal of the project is to demonstrate practical usage of **MongoDB** as a NoSQL database, including
CRUD operations, aggregation pipelines, indexing, and authentication.

The application allows users to manage tasks (appointments) with secure access and data isolation per user.
The project is implemented using the **MERN stack**.

---

## System Architecture

The application follows a **client-server architecture**:

- **Frontend**: React
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: JWT stored in HTTP-only cookies

The frontend communicates with the backend through a RESTful API.
The backend handles business logic, authentication, and database operations.

---

## Technologies Used

- MongoDB (NoSQL database)
- Express.js
- React
- Node.js
- Mongoose
- JWT Authentication
- Axios

---

## Database Schema Description

### User Collection

```json
{
  "_id": "ObjectId",
  "username": "String",
  "email": "String",
  "password": "Hashed String"
}
## API Documentation
## Authentication Endpoints

POST /register – Register a new user

POST /login – User login

POST /logout – User logout

GET /verify – Verify authentication token

## Task Endpoints 

GET /tasks – Get all user tasks

POST /tasks – Create a new task

GET /tasks/:id – Get task by ID

PUT /tasks/:id – Update task

DELETE /tasks/:id – Delete task

GET /tasks-stats – Aggregation endpoint (task statistics by status)
