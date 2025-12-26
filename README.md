# Todo React App with Multi-tenant Support

A React todo application that integrates with a PostgREST backend using JWT authentication and multi-tenant schema switching.

## Features

- **User Authentication**: Login and signup functionality
- **Multi-tenant Support**: Each organization gets its own schema
- **Todo Management**: Create, read, update, and delete todos
- **Automatic Schema Switching**: Backend automatically routes requests to the correct tenant schema

## Prerequisites

- Node.js and npm installed
- PostgREST backend server running (default: `http://localhost:3000`)
- Database with multi-tenant setup as described in the documentation

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open in your default browser at `http://localhost:3001`.

## Configuration

The API URL can be configured via environment variable:
- Create a `.env` file in the root directory
- Add: `REACT_APP_API_URL=http://your-api-server:3000`

Default API URL: `http://localhost:3000`

## Usage

### 1. Sign Up (New Organizations)
- Click "Sign up here" on the login page
- Enter your organization name, email, and password
- This creates a new tenant schema and user account

### 2. Login (Existing Organizations)
- Enter your email and password
- You'll be redirected to your organization's todo list

### 3. Manage Todos
- **Add Todo**: Type a task and press Enter or click "Add Task"
- **Complete Todo**: Click the checkbox to mark as complete
- **Delete Todo**: Click the "Delete" button to remove a todo
- **Logout**: Click the "Logout" button to end your session

## Architecture

### API Client (`src/services/api.js`)
Centralized Axios instance with request interceptors that automatically:
- Add JWT authorization headers
- Add tenant schema headers (`Accept-Profile` for GET, `Content-Profile` for POST/PUT/PATCH/DELETE)

### Components
- **App**: Main application with routing logic
- **Login**: User authentication
- **Signup**: New organization registration
- **TodoList**: Todo management interface

### Multi-tenant Flow

1. **Authentication**: User logs in via `/rpc/login` endpoint
2. **Token Storage**: JWT and tenant ID stored in localStorage
3. **Schema Routing**: All subsequent API calls include tenant headers
4. **Data Isolation**: Each tenant's data is stored in a separate schema

## API Endpoints

- `POST /rpc/login` - User authentication
- `POST /rpc/signup` - New organization registration
- `GET /todos` - Fetch todos (with `Accept-Profile` header)
- `POST /todos` - Create todo (with `Content-Profile` header)
- `PATCH /todos?id=eq.{id}` - Update todo
- `DELETE /todos?id=eq.{id}` - Delete todo

## Security Features

- JWT-based authentication
- Tenant isolation via database schemas
- Automatic header injection prevents cross-tenant data access
- Pre-request hooks verify tenant authorization

## Development

The app uses Create React App with a minimal template. All styling is done with inline styles for simplicity, but can easily be migrated to CSS modules or styled-components.

## Troubleshooting

1. **403 Access Denied**: Check that JWT token contains correct tenant claim
2. **404 Not Found**: Ensure PostgREST recognizes the tenant schema (may need restart)
3. **CORS Issues**: Ensure PostgREST server allows requests from your React app domain
