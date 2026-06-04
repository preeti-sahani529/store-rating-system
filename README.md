# Store Rating Platform

## Overview

Store Rating Platform is a full-stack web application where users can rate stores, store owners can view ratings for their stores, and administrators can manage users and stores.

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

### Database

* MySQL

## Features

### Admin

* Login
* Dashboard with total users, stores, and ratings
* Add users
* Add stores
* View all users
* View user details
* View all stores
* Filter users and stores

### User

* Register
* Login
* Change Password
* View Stores
* Search Stores
* Submit Ratings
* Update Ratings

### Store Owner

* Login
* Change Password
* View Average Rating
* View Users Who Rated Store

## Installation

### Clone Repository

git clone <repository-url>

### Backend Setup

cd backend

npm install

Create a .env file and configure:

DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
JWT_SECRET=
PORT=

Run:

npm run dev

### Frontend Setup

cd frontend

npm install

npm run dev

## API Endpoints

### Authentication

* POST /api/auth/register
* POST /api/auth/login
* PUT /api/auth/change-password

### Admin

* GET /api/admin/dashboard
* POST /api/admin/add-user
* POST /api/admin/add-store
* GET /api/admin/users
* GET /api/admin/users/:id
* GET /api/admin/stores

### User

* GET /api/stores
* GET /api/stores/search
* POST /api/ratings
* PUT /api/ratings

### Owner

* GET /api/owner/dashboard
* GET /api/owner/ratings

## Author

Preeti Sahani

B.Tech Computer Science & Engineering (Artificial Intelligence)

Gandhi Institute for Technology
