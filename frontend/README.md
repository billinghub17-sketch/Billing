# Billing App Frontend

A modern React-based frontend for the MERN stack billing application with beautiful Tailwind CSS styling.

## Features

- **Authentication**: Secure login/register with JWT tokens
- **Dashboard**: Overview with statistics and quick actions
- **Product Management**: CRUD operations for products with search functionality
- **Order Management**: Create, view, and manage orders
- **Invoice Generation**: Create and print professional invoices
- **Template Management**: Customize invoice layouts with presets
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Clean and intuitive design with Tailwind CSS

## Tech Stack

- **React 19** - Latest React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Icons** - Beautiful icon library
- **React To Print** - Print functionality

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```

## Project Structure

```
src/
├── api/                 # API service functions
│   ├── index.js        # Axios configuration
│   ├── auth.js         # Authentication API
│   ├── products.js     # Products API
│   ├── orders.js       # Orders API
│   └── presets.js      # Presets API
├── components/         # React components
│   ├── Login.jsx       # Login form
│   ├── Register.jsx    # Registration form
│   ├── Dashboard.jsx   # Main dashboard layout
│   ├── DashboardHome.jsx # Dashboard overview
│   ├── Products.jsx    # Products management
│   ├── Orders.jsx      # Orders list
│   ├── Invoice.jsx     # Invoice creation
│   └── Presets.jsx     # Template management
├── context/            # React context
│   └── AuthContext.jsx # Authentication context
├── App.jsx            # Main app component
└── main.jsx           # App entry point
```

## API Configuration

The frontend is configured to connect to the backend API at `http://localhost:5000/api`. Make sure your backend server is running on this port.

## Key Features

### Authentication
- Secure JWT-based authentication
- Automatic token management
- Protected routes
- Persistent login state

### Dashboard
- Overview statistics (products, orders, revenue)
- Recent orders list
- Quick action buttons
- Responsive design

### Products
- Grid layout with product cards
- Search functionality
- Add/Edit/Delete operations
- Image support (optional)

### Orders
- List all orders with status
- View order details
- Print invoices
- Create new orders

### Invoice Generation
- Real-time preview
- Product selection
- Customer information
- Print functionality
- Template selection

### Templates
- Custom invoice layouts
- JSON-based configuration
- Default template support
- CRUD operations

## Development

### Adding New Features
1. Create new components in `src/components/`
2. Add API functions in `src/api/`
3. Update routing in `App.jsx`
4. Add navigation links in `Dashboard.jsx`

### Styling
- Uses Tailwind CSS utility classes
- Responsive design with mobile-first approach
- Consistent color scheme and spacing
- Modern UI components

### State Management
- React Context for authentication
- Local state for component-specific data
- API calls for data fetching

## Deployment

The app can be deployed to any static hosting service:

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Configure environment variables if needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
