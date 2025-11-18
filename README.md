# Elixion Diet Plan Platform - User Registration

A full-stack web application for the Elixion Diet Plan Platform with secure user registration and authentication.

## Features

- User registration with email and password
- Secure password hashing using bcrypt
- JWT-based authentication
- Input validation on both client and server side
- PostgreSQL database with proper indexing
- RESTful API design
- Comprehensive test coverage
- Responsive UI design

## Technology Stack

### Backend
- Node.js & Express.js
- PostgreSQL database
- bcrypt for password hashing
- JWT for authentication
- express-validator for input validation

### Frontend
- React
- Axios for API calls
- CSS3 with responsive design

### Testing
- Jest for unit and integration tests
- Supertest for API testing

## Project Structure

```
elixion_demo_greeting/
├── server/
│   ├── config/
│   │   └── database.js           # Database configuration
│   ├── controllers/
│   │   └── authController.js     # Authentication controllers
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT authentication middleware
│   │   └── validation.js         # Request validation middleware
│   ├── models/
│   │   └── User.js               # User model
│   ├── routes/
│   │   └── auth.js               # Authentication routes
│   ├── utils/
│   │   └── auth.js               # Auth utilities (hashing, JWT)
│   └── index.js                  # Express server entry point
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── RegistrationForm.jsx
│   │   └── styles/
│   │       └── RegistrationForm.css
│   └── package.json
├── database/
│   └── schema.sql                # Database schema
├── __tests__/                    # Test files
│   ├── auth.test.js
│   └── utils/
│       └── auth.test.js
├── .env.example                  # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/gumruyanzh/elixion_demo_greeting.git
cd elixion_demo_greeting
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
# Create the database
createdb elixion_diet_plan

# Run the schema
psql elixion_diet_plan < database/schema.sql
```

4. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials and JWT secret
```

5. Start the development server:
```bash
npm run dev
```

The backend server will run on `http://localhost:3001`

## API Documentation

### Base URL
```
http://localhost:3001/api
```

### Endpoints

#### 1. Register User
**POST** `/auth/register`

Register a new user with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Password Requirements:**
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "createdAt": "2025-11-18T16:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "errors": [
    {
      "field": "password",
      "message": "Password must be at least 8 characters long"
    }
  ]
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

#### 2. Login User
**POST** `/auth/login`

Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

#### 3. Get User Profile
**GET** `/auth/me`

Get the current user's profile (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "createdAt": "2025-11-18T16:00:00.000Z",
      "lastLogin": "2025-11-18T16:30:00.000Z"
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "No token provided"
}
```

#### 4. Health Check
**GET** `/health`

Check if the server is running.

**Success Response (200):**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-11-18T16:00:00.000Z"
}
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Security Features

1. **Password Security**
   - Passwords are hashed using bcrypt with 12 salt rounds
   - Plain text passwords are never stored
   - Password strength validation enforced

2. **Authentication**
   - JWT tokens with 24-hour expiration
   - Tokens required for protected routes
   - Secure token verification

3. **Input Validation**
   - Email format validation
   - Password complexity requirements
   - SQL injection prevention through parameterized queries
   - XSS protection through input sanitization

4. **Database Security**
   - Indexed fields for performance
   - Unique constraints on email
   - Automatic timestamp updates
   - Connection pooling with limits

## Database Schema

### Users Table

| Column        | Type         | Constraints              |
|---------------|--------------|--------------------------|
| id            | SERIAL       | PRIMARY KEY              |
| email         | VARCHAR(255) | UNIQUE, NOT NULL         |
| password_hash | VARCHAR(255) | NOT NULL                 |
| first_name    | VARCHAR(100) |                          |
| last_name     | VARCHAR(100) |                          |
| created_at    | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP|
| updated_at    | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP|
| is_active     | BOOLEAN      | DEFAULT TRUE             |
| last_login    | TIMESTAMP    |                          |

**Indexes:**
- `idx_users_email` on email column
- `idx_users_created_at` on created_at column

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=elixion_diet_plan
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Secret
JWT_SECRET=your_jwt_secret_key_change_in_production

# Server Configuration
PORT=3001
NODE_ENV=development

# CORS
CLIENT_URL=http://localhost:3000
```

## Development

### Code Style
- Follow JavaScript Standard Style
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

### Git Workflow
1. Create a feature branch from `main`
2. Make your changes
3. Write/update tests
4. Commit with descriptive messages
5. Push and create a pull request

## Future Enhancements

- Email verification
- Password reset functionality
- OAuth integration (Google, Facebook)
- Two-factor authentication
- User profile management
- Account deletion
- Rate limiting
- Refresh tokens
- Remember me functionality

## License

ISC

## Author

Elixion Development Team

## Support

For issues and questions, please open an issue in the GitHub repository.
