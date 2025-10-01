# 🦋 Hollow Knight Characters API

This project was created as part of the `HollowDev challenge` from [this link](https://github.com/MicroClub-USTHB/Hollow-Dev/blob/main/easy/fileUploader.md)  
You can also find more great challenges in the same repository.

## 📝 Description

A **RESTful API** built with **Express.js**, **MongoDB Atlas**, and **JWT Authentication** to manage Hollow Knight characters.  
Includes **authentication**, **role-based access control**, and full **CRUD operations** on characters with pagination.

---

## 🚀 Features

- 🔐 **Authentication & Roles**

  - JWT-based login & signup.
  - Role-based access (`user`, `admin`).

- 👤 **User Management**

  - Self account update.
  - Admin can manage all users.

- 🎭 **Hollow Knight Characters CRUD**
  - Paginated listing of characters (`page` + `limit`).
  - Get character by ID.
  - Create, update, delete characters.
  - Delete restricted to **admins**.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT
- **Middlewares:** `authenticateJWT`, `authorizeRole`
- **Utilities:** bcrypt for password hashing

---

## 📂 Project Structure

```
📦 hollow-knight-api
 ┣ 📂 controllers
 ┃ ┣ authController.js
 ┃ ┗ characterController.js
 ┣ 📂 data
 ┃ ┣ connectToDB.js
 ┃ ┗ models
 ┃   ┣ user.js
 ┃   ┗ character.js
 ┣ 📂 middlewares
 ┃ ┣ authMiddleware.js
 ┃ ┗ authorizeRole.js
 ┣ 📂 util
 ┃ ┣ hashPassword.js
 ┃ ┗ jwtUtils.js
 ┣ 📂 routes
 ┃ ┣ authRoutes.js
 ┃ ┗ characterRoutes.js
 ┣ 📜 insertCharactersOnce.js
 ┣ 📜 hollow_knight_characters.json
 ┣ 📜 server.js
 ┣ 📜 .env
 ┗ 📜 README.md
```

---

## ⚙️ Installation

1. Clone the repo:

   ```bash
   git clone https://github.com/your-username/hollow-knight-api.git
   cd hollow-knight-api
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure environment variables in `.env`:

   ```env
   PORT=5000
   DATABASE_URL=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secret_key
   JWT_EXPIRES_IN=1d
   ```

4. (Optional) Insert Hollow Knight characters into DB:

   ```bash
   node insertCharactersOnce.js
   ```

5. Start the server:
   ```bash
   npm run dev   # with nodemon
   ```
   or
   ```bash
   node server.js
   ```

---

## 📌 API Endpoints

### 🔑 Auth Routes (`/auth`)

| Method | Endpoint     | Access | Description         |
| ------ | ------------ | ------ | ------------------- |
| POST   | `/signup`    | Public | Register a new user |
| POST   | `/login`     | Public | Login & get JWT     |
| GET    | `/users`     | Admin  | Get all users       |
| GET    | `/users/me`  | User   | Get current user    |
| GET    | `/users/:id` | Admin  | Get user by ID      |
| PATCH  | `/users/me`  | User   | Update own account  |
| PATCH  | `/users/:id` | Admin  | Update user by ID   |
| DELETE | `/users/:id` | Admin  | Delete user         |

---

### 🎭 Character Routes (`/api`)

| Method | Endpoint          | Access | Description                                         |
| ------ | ----------------- | ------ | --------------------------------------------------- |
| GET    | `/characters`     | User   | Get characters with pagination (`?page=1&limit=10`) |
| GET    | `/characters/:id` | User   | Get character by ID                                 |
| POST   | `/characters`     | User   | Create new character                                |
| PUT    | `/characters/:id` | User   | Update character by ID                              |
| DELETE | `/characters/:id` | Admin  | Delete character by ID                              |

---

## 🔒 Authentication

All protected routes require sending the JWT in headers:

```http
Authorization: Bearer <your_token>
```

---

## 🧪 Example Usage

### Register User

```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"knight","password":"pale_king123","role":"user"}'
```

### Login

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"knight","password":"pale_king123"}'
```

### Get Paginated Characters

```bash
curl -X GET "http://localhost:5000/api/characters?page=1&limit=5" \
  -H "Authorization: Bearer <your_token>"
```

---

## 📖 Notes

- Insert default Hollow Knight characters using `insertCharactersOnce.js`.
- By default, only **admins** can delete characters or users.

---

## 📜 License

MIT License © 2025
