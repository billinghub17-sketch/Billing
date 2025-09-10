# Setup Guide - MERN Stack Billing Application

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Quick Setup

### 1. Install All Dependencies

From the root directory, run:
```bash
npm run install-all
```

Or manually install in each directory:
```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Setup

Create a `.env` file in the `backend` directory with the following content:

```env
PORT=5000
c
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Cloudinary Configuration (for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

**Important**: Change the JWT_SECRET to a secure random string in production.

### 3. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service: `mongod`
3. The app will automatically create the database

#### Option B: MongoDB Atlas (Cloud)
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Replace `MONGODB_URI` in the `.env` file

### 4. Cloudinary Setup (for image uploads)
1. Sign up for a free account at [Cloudinary](https://cloudinary.com/)
2. Get your Cloud Name, API Key, and API Secret from your dashboard
3. Add these credentials to your `.env` file
4. Images will be stored in a folder called `billing-app/products` in your Cloudinary account

### 5. Start the Application

#### Start Both Servers (Recommended)
From the root directory:
```bash
npm run dev
```

This will start:
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

#### Start Servers Separately

Backend only:
```bash
npm run backend
```

Frontend only:
```bash
npm run frontend
```

### 6. Access the Application

1. Open your browser and go to: http://localhost:5173
2. Register a new account
3. Start using the billing application!

## Features Available

### Dashboard
- Overview statistics
- Recent orders
- Quick actions

### Products
- Add, edit, delete products
- Search functionality
- Product images (optional)

### Orders
- Create new orders
- View order history
- Print invoices

### Templates
- Customize invoice layouts
- JSON-based configuration
- Set default templates

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check your connection string in `.env`
   - Verify network connectivity

2. **Port Already in Use**
   - Change the PORT in `.env` file
   - Kill processes using the ports

3. **Dependency Issues**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

4. **Frontend Not Loading**
   - Check if backend is running
   - Verify API URL in `frontend/src/api/index.js`

### Development Tips

1. **Backend Development**
   - Server auto-restarts with nodemon
   - Check console for errors
   - Use Postman to test API endpoints

2. **Frontend Development**
   - Hot reload enabled
   - Check browser console for errors
   - Use React DevTools for debugging

3. **Database**
   - Use MongoDB Compass for database management
   - Check collections and documents
   - Monitor query performance

## Production Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Deploy to platforms like Heroku, Railway, or Render
3. Update frontend API URL to production backend URL

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Vercel, Netlify, or similar
3. Configure environment variables if needed

## Support

If you encounter issues:
1. Check the console logs
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check environment variables
5. Review the README files in backend/ and frontend/ directories
