# TaskMaster - Full Stack Task Management Application

A modern, scalable web application with authentication and dashboard, built as part of the PrimeTrade Frontend Developer Internship assignment.

## 🚀 Features

### Frontend
- ✅ Built with **React.js** and **Vite**
- ✅ Responsive design using **TailwindCSS**
- ✅ Client-side and server-side form validation
- ✅ Protected routes (login required for dashboard)
- ✅ JWT-based authentication
- ✅ Real-time toast notifications
- ✅ Search and filter functionality

### Backend
- ✅ **Node.js** with **Express.js**
- ✅ **MongoDB** database with Mongoose ODM
- ✅ JWT authentication middleware
- ✅ Password hashing with bcrypt
- ✅ Comprehensive error handling
- ✅ Input validation with express-validator

### Core Functionality
- 🔐 User registration and login
- 👤 User profile management
- ✏️ CRUD operations on tasks
- 🔍 Search tasks by title/description
- 🎯 Filter by status (pending, in-progress, completed)
- 📊 Filter by priority (low, medium, high)
- 📈 Task statistics dashboard
- 🚪 Secure logout flow

## 📁 Project Structure

```
assignment-primetrade/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   └── taskController.js     # Task CRUD logic
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication
│   │   ├── errorHandler.js       # Error handling
│   │   └── validator.js          # Input validation
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Task.js               # Task schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── taskRoutes.js         # Task endpoints
│   ├── .env                      # Environment variables
│   ├── .env.example              # Example env file
│   ├── package.json
│   └── server.js                 # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx        # Navigation bar
    │   │   ├── ProtectedRoute.jsx # Route protection
    │   │   ├── TaskCard.jsx      # Task display card
    │   │   └── TaskModal.jsx     # Task create/edit modal
    │   ├── context/
    │   │   └── AuthContext.jsx   # Auth state management
    │   ├── pages/
    │   │   ├── Home.jsx          # Landing page
    │   │   ├── Login.jsx         # Login page
    │   │   ├── Register.jsx      # Registration page
    │   │   └── Dashboard.jsx     # Main dashboard
    │   ├── utils/
    │   │   └── axios.js          # API configuration
    │   ├── App.jsx               # Main app component
    │   ├── index.css             # Global styles
    │   └── main.jsx              # Entry point
    ├── .env                      # Environment variables
    ├── .env.example              # Example env file
    ├── package.json
    ├── tailwind.config.js        # Tailwind configuration
    └── vite.config.js            # Vite configuration
```

## 🛠️ Tech Stack

### Frontend
- React.js 19
- Vite
- React Router DOM
- Axios
- TailwindCSS
- React Hot Toast
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- dotenv
- CORS

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd assignment-primetrade
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/primetrade
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` to a strong random string in production.

Start MongoDB (if using local):
```bash
mongod
```

Run the backend:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🧪 Testing the Application

### Manual Testing Flow

1. **Registration:**
   - Navigate to `/register`
   - Fill in name, email, and password
   - Password must contain uppercase, lowercase, and number
   - Successful registration redirects to dashboard

2. **Login:**
   - Navigate to `/login`
   - Enter credentials
   - Successful login redirects to dashboard

3. **Dashboard:**
   - View task statistics
   - Create new tasks
   - Edit existing tasks
   - Delete tasks
   - Search tasks by title/description
   - Filter by status and priority

4. **Logout:**
   - Click logout button
   - Redirects to login page
   - Token cleared from localStorage

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Tasks
- `GET /api/tasks` - Get all user tasks (Protected)
- `GET /api/tasks/stats` - Get task statistics (Protected)
- `GET /api/tasks/:id` - Get single task (Protected)
- `POST /api/tasks` - Create task (Protected)
- `PUT /api/tasks/:id` - Update task (Protected)
- `DELETE /api/tasks/:id` - Delete task (Protected)

### Query Parameters for GET /api/tasks
- `status` - Filter by status (pending, in-progress, completed)
- `priority` - Filter by priority (low, medium, high)
- `search` - Search in title and description
- `sort` - Sort tasks (default: -createdAt)

## 🔒 Security Features

1. **Password Security**
   - Passwords hashed with bcrypt (10 rounds)
   - Minimum 6 characters with complexity requirements
   - Password field excluded from query results

2. **JWT Authentication**
   - Token-based authentication
   - Secure token storage in localStorage
   - Automatic token attachment to API requests
   - Token expiration (7 days default)

3. **Input Validation**
   - Server-side validation with express-validator
   - Client-side validation in forms
   - Sanitization of user inputs

4. **Authorization**
   - Protected routes on both frontend and backend
   - User can only access their own tasks
   - Middleware-based route protection

5. **Error Handling**
   - Comprehensive error handling middleware
   - Informative error messages without exposing sensitive data
   - Proper HTTP status codes

## 📈 Scalability Considerations

### Current Architecture Benefits
1. **Modular Structure**
   - Separation of concerns (controllers, routes, middleware)
   - Reusable components and utilities
   - Easy to add new features

2. **Database Optimization**
   - Indexed fields for faster queries
   - Efficient query patterns
   - Schema validation

3. **Frontend Optimization**
   - Code splitting with React Router
   - Lazy loading potential
   - Optimized re-renders with proper state management

### Production Scaling Strategy

#### 1. Backend Scaling
```javascript
// Load balancing with PM2
pm2 start server.js -i max

// Use Redis for session management
import RedisStore from 'connect-redis';
import Redis from 'ioredis';

const redisClient = new Redis(process.env.REDIS_URL);
// Implement token blacklisting for logout
```

#### 2. Database Scaling
- **MongoDB Atlas** with auto-scaling
- **Read replicas** for read-heavy operations
- **Sharding** based on user_id for horizontal scaling
- **Caching layer** with Redis for frequently accessed data

```javascript
// Example caching implementation
import Redis from 'ioredis';
const redis = new Redis();

// Cache task statistics
const cacheKey = `stats:${userId}`;
const cached = await redis.get(cacheKey);
if (cached) return JSON.parse(cached);

// If not cached, fetch and store
const stats = await calculateStats();
await redis.setex(cacheKey, 300, JSON.stringify(stats)); // 5 min TTL
```

#### 3. Frontend Optimization
```javascript
// Code splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));

// API response caching
import { QueryClient, QueryClientProvider } from 'react-query';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5 * 60 * 1000 } // 5 minutes
  }
});

// CDN for static assets
// Use Cloudflare or AWS CloudFront
```

#### 4. Infrastructure
- **Container orchestration** with Docker + Kubernetes
- **CI/CD pipeline** with GitHub Actions
- **Monitoring** with New Relic or Datadog
- **Logging** with ELK stack or CloudWatch
- **Rate limiting** to prevent abuse

```javascript
// Rate limiting example
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

#### 5. Real-time Features
```javascript
// Socket.io for real-time updates
import { Server } from 'socket.io';

const io = new Server(server);
// Push task updates to connected clients
io.to(userId).emit('taskUpdate', task);
```

#### 6. Microservices Migration Path
```
Current Monolith → Microservices
├── Auth Service (User management, JWT)
├── Task Service (CRUD operations)
├── Notification Service (Email, push)
└── Analytics Service (Statistics, reporting)

Communication: REST APIs or gRPC
Message Queue: RabbitMQ or Kafka
```

## 🚀 Deployment

### Backend (Heroku/Railway/Render)
```bash
# Set environment variables
DATABASE_URL=<mongodb-atlas-url>
JWT_SECRET=<strong-secret>
NODE_ENV=production

# Deploy
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
# Build
npm run build

# Set environment variable
VITE_API_URL=<backend-url>/api

# Deploy
vercel --prod
```

### Docker Deployment
```dockerfile
# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]

# Frontend Dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🧪 Future Enhancements

- [ ] Unit and integration tests (Jest, Supertest, React Testing Library)
- [ ] Email verification for registration
- [ ] Password reset functionality
- [ ] Task sharing and collaboration
- [ ] File attachments for tasks
- [ ] Task comments and activity log
- [ ] WebSocket for real-time updates
- [ ] Dark mode toggle
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Export tasks (CSV, PDF)

## 👨‍💻 Developer

Created for PrimeTrade Frontend Developer Internship Assignment

## 📄 License

This project is created for educational and assignment purposes.

---

**Note:** Make sure MongoDB is running before starting the backend server. For production deployment, use MongoDB Atlas or another managed database service.
