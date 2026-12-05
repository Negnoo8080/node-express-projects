# Node.js and Express Projects

Five back-end projects built with Node.js and Express. They cover REST APIs with JSON files, calling an outside API, login with sessions, and an MVC app with MySQL.

Built for Web Programming, Sheridan College, Fall 2025.

## Tech stack

- Node.js and Express 5
- JavaScript, HTML and CSS
- MySQL (`mysql` and `mysql2` drivers)
- bcrypt and express-session
- axios and dotenv
- OpenWeatherMap API

## Projects

| Folder | What it is | Data |
|---|---|---|
| [01-task-manager-api](01-task-manager-api) | REST API and web page to add, list, update and delete tasks | JSON file |
| [02-weather-app](02-weather-app) | Search a city and see its current weather | OpenWeatherMap API |
| [03-employee-api](03-employee-api) | REST API with full CRUD for employees | JSON file |
| [04-login-auth-app](04-login-auth-app) | Register, log in and log out with hashed passwords and sessions | MySQL |
| [05-mvc-registration-app](05-mvc-registration-app) | User registration split into models, views, controllers and routes | MySQL |

## Features

**01 Task manager API**
- `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`
- Returns 400 when the title or description is missing and 404 when a task does not exist
- A simple web page uses `fetch` to show, add and delete tasks

**02 Weather app**
- The server calls OpenWeatherMap with axios, so the API key stays on the server
- The key is read from a `.env` file
- The page shows the temperature, the "feels like" temperature and the condition

**03 Employee API**
- Full CRUD on `/employees`
- Checks that first name, last name and email are sent when creating an employee
- Saves every change to `employees.json`

**04 Login and auth app**
- Passwords are hashed with bcrypt before they are saved
- Login checks the hash and stores the user in a session
- The home page is only shown to logged-in users
- Client-side form validation with JavaScript (required fields and email format)

**05 MVC registration app**
- Code is split into `models`, `views`, `controllers`, `routes` and `config`
- Saves new users to MySQL with parameterized queries

## How to run

You need Node.js. Each project runs on its own:

```bash
cd 01-task-manager-api
npm install
node app.js
```

**Weather app:** get a free API key from [OpenWeatherMap](https://openweathermap.org/api), copy `.env.example` to `.env` and put your key in it.

**Projects 04 and 05:** they need MySQL. Create the database with the `schema.sql` file in each folder. The connection uses `localhost` and `root` with no password by default. You can change this with the `DB_HOST`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` environment variables.

| Project | URL |
|---|---|
| 01 | http://localhost:3000 |
| 02 | http://localhost:8000 |
| 03 | http://localhost:3000/employees |
| 04 | http://localhost:3000 |
| 05 | http://localhost:5000 |

## Screenshots

**01 Task manager**

![Task manager](01-task-manager-api/screenshots/01-task-list.png)

**02 Weather app**

![Weather app](02-weather-app/screenshots/01-weather-toronto.png)

## What I learned

- How to build REST routes in Express and return the right status codes
- Why an API key should stay on the server and in a `.env` file
- How to hash passwords with bcrypt and keep users logged in with sessions
- How the MVC pattern keeps database code, routes and pages apart
