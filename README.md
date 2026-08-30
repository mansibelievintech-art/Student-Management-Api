# Student Employee API

A REST API made with Node.js, Express, MongoDB and Mongoose.

## Setup

1. Install Node.js and MongoDB.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Update the values in `.env`.
5. Run `npm run dev`.

## Authentication routes

| Method | Route | Access |
| --- | --- | --- |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/profile` | Logged-in user |

## Employee routes

| Method | Route | Access |
| --- | --- | --- |
| GET | `/api/employees` | Logged-in user |
| GET | `/api/employees/:id` | Logged-in user |
| POST | `/api/employees` | Logged-in user |
| PUT | `/api/employees/:id` | Logged-in user |
| DELETE | `/api/employees/:id` | Admin only |

Send the JWT in the request header:

`Authorization: Bearer YOUR_TOKEN`

## Register body

```json
{
  "name": "Rahul Kumar",
  "email": "rahul@example.com",
  "password": "rahul123"
}
```

## Login body

```json
{
  "email": "rahul@example.com",
  "password": "rahul123"
}
```

## Employee body

```json
{
  "name": "Aman Sharma",
  "email": "aman@example.com",
  "department": "IT",
  "position": "Developer",
  "salary": 30000,
  "phone": "9876543210",
  "joiningDate": "2026-08-30"
}
```

New accounts receive the `user` role. Change a user's role to `admin` in MongoDB to allow employee deletion.
