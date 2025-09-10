# MERN Stack Billing Application

A complete full-stack web application for creating and managing invoices/bills built with MongoDB, Express.js, React, and Node.js.

## 🚀 Features

### Backend (Node.js + Express + MongoDB)
- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **Product Management**: CRUD operations for products with images
- **Order Management**: Create and manage orders with customer details
- **Invoice Templates**: Customizable invoice layouts with presets
- **RESTful API**: Well-structured API endpoints with validation
- **MongoDB Integration**: Mongoose schemas with relationships

### Frontend (React + Vite + Tailwind CSS)
- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **Dashboard**: Overview with statistics and quick actions
- **Product Catalog**: Grid layout with search and CRUD operations
- **Invoice Generator**: Real-time preview with print functionality
- **Order Management**: View and manage all orders
- **Template System**: Custom invoice layouts
- **Mobile Responsive**: Works perfectly on all devices

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing

### Frontend
- **React 19** - Latest React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Icons** - Beautiful icon library
- **React To Print** - Print functionality

## 📁 Project Structure

```
Billing/
├── backend/                 # Node.js + Express backend
│   ├── controllers/        # Route controllers
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── index.js          # Server entry point
│   └── package.json      # Backend dependencies
├── frontend/              # React + Vite frontend
│   ├── src/
│   │   ├── api/          # API service functions
│   │   ├── components/   # React components
│   │   ├── context/      # React context
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # App entry point
│   └── package.json      # Frontend dependencies
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment file**:
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/billing-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. **Start MongoDB** (if running locally):
   ```bash
   mongod
   ```

5. **Start the backend server**:
   ```bash
   npm run dev
   ```

The backend will be running at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

The frontend will be running at `http://localhost:5173`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products (protected)
- `GET /api/products/:id` - Get single product (protected)
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)

### Orders
- `GET /api/orders` - Get all orders (protected)
- `GET /api/orders/:id` - Get single order (protected)
- `POST /api/orders` - Create order (protected)
- `PATCH /api/orders/:id/status` - Update order status (protected)

### Presets
- `GET /api/presets` - Get all presets (protected)
- `GET /api/presets/:id` - Get single preset (protected)
- `POST /api/presets` - Create preset (protected)
- `PUT /api/presets/:id` - Update preset (protected)
- `DELETE /api/presets/:id` - Delete preset (protected)

## 🎯 Key Features

### User Authentication
- Secure registration and login
- JWT token-based authentication
- Protected routes
- Password hashing with bcrypt

### Product Management
- Add, edit, delete products
- Product images (optional)
- Search functionality
- Grid layout display

### Order Management
- Create orders with multiple products
- Customer information
- Order status tracking
- Invoice generation

### Invoice System
- Real-time preview
- Print functionality
- Customizable templates
- Professional layout

### Dashboard
- Overview statistics
- Recent orders
- Quick actions
- Responsive design

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/billing-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### MongoDB Setup

1. **Local MongoDB**:
   - Install MongoDB locally
   - Start the MongoDB service
   - Use connection string: `mongodb://localhost:27017/billing-app`

2. **MongoDB Atlas (Cloud)**:
   - Create a MongoDB Atlas account
   - Create a cluster
   - Get connection string
   - Replace `MONGODB_URI` in `.env`

## 🚀 Deployment

### Backend Deployment
1. Set up environment variables on your hosting platform
2. Deploy to platforms like:
   - Heroku
   - Railway
   - Render
   - DigitalOcean

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the documentation in the `backend/README.md` and `frontend/README.md`
2. Open an issue on GitHub
3. Contact the maintainers

## 🎉 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- MongoDB team for the database
- Express.js team for the web framework
- All contributors and users of this project
