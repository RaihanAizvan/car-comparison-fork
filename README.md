# Car Comparison App

A comprehensive car comparison application built with Node.js, Express, and SQLite following the MVC (Model-View-Controller) architecture. This application allows users to compare up to 4 cars simultaneously with detailed specifications and provides admin functionality for managing cars and users.

## 🚗 Features

### User Features
- **Car Browsing**: Browse all available cars with filtering options
- **Car Comparison**: Compare up to 4 cars side by side
- **Detailed Car Information**: View comprehensive car specifications
- **Search & Filter**: Filter cars by brand, fuel type, and search terms
- **User Profile Management**: Update profile information and change passwords
- **Responsive Design**: Modern, mobile-friendly interface

### Admin Features
- **User Management**: Full CRUD operations for user accounts
- **Car Management**: Add, edit, and delete car listings
- **Dashboard**: Overview of system statistics
- **Role-based Access Control**: Secure admin-only areas

### Car Specifications
- Basic Information (Brand, Model, Year)
- Pricing (Ex-showroom and On-road prices)
- Performance (Power, Engine, Mileage)
- Technical Details (Fuel Type, Transmission, Seating)
- Images and Descriptions

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **View Engine**: EJS (Embedded JavaScript)
- **Authentication**: Session-based with bcrypt
- **Frontend**: Bootstrap 5, Font Awesome
- **Architecture**: MVC (Model-View-Controller)

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 14 or higher)
- **npm** (Node Package Manager)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd car-comparison-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

4. **Access the application**
   - Open your browser and navigate to `http://localhost:3000`
   - Default admin credentials:
     - Username: `admin`
     - Password: `admin123`

## 📁 Project Structure

```
car-comparison-app/
├── config/
│   └── database.js          # Database configuration
├── models/
│   ├── User.js              # User model with CRUD operations
│   └── Car.js               # Car model with CRUD operations
├── middleware/
│   └── auth.js              # Authentication middleware
├── routes/
│   ├── index.js             # Main routes (login, dashboard)
│   ├── admin.js             # Admin routes (users, cars)
│   ├── cars.js              # Car-related routes
│   └── users.js             # User profile routes
├── views/
│   ├── partials/
│   │   └── header.ejs       # Common header partial
│   ├── admin/
│   │   ├── dashboard.ejs    # Admin dashboard
│   │   ├── users.ejs        # User management
│   │   ├── user-form.ejs    # User add/edit form
│   │   ├── cars.ejs         # Car management
│   │   └── car-form.ejs     # Car add/edit form
│   ├── index.ejs            # Login page
│   ├── dashboard.ejs        # User dashboard
│   ├── cars.ejs             # Car listing page
│   ├── car-detail.ejs       # Car detail page
│   ├── compare.ejs          # Car comparison page
│   ├── profile.ejs          # User profile page
│   ├── error.ejs            # Error page
│   └── layout.ejs           # Main layout template
├── data/                    # Database files (created automatically)
├── server.js                # Main application file
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## 🔐 Authentication & Security

- **Session-based Authentication**: Secure user sessions
- **Password Hashing**: Bcrypt encryption for passwords
- **Role-based Access Control**: Admin and user roles
- **Protected Routes**: Middleware protection for sensitive areas
- **Input Validation**: Form validation and sanitization

## 🚗 Car Comparison Features

### Comparison Capabilities
- **Up to 4 Cars**: Compare multiple cars simultaneously
- **Side-by-Side View**: Easy-to-read comparison table
- **Comprehensive Specs**: All car specifications included
- **Print Functionality**: Print comparison results
- **Quick Selection**: Easy car selection for comparison

### Comparison Categories
- Basic Information (Brand, Model, Year)
- Pricing (Ex-showroom, On-road prices)
- Performance (Power, Engine, Mileage)
- Technical Specifications (Fuel, Transmission, Seating)
- Additional Details (Description, Images)

## 👥 User Management

### User Roles
- **Admin**: Full system access, user and car management
- **User**: Browse cars, compare, manage profile

### User Operations
- Create new user accounts
- Edit user information
- Change passwords
- Manage user roles
- Delete user accounts (admin only)

## 🚙 Car Management

### Car Information
- **Basic Details**: Brand, Name, Model, Year
- **Pricing**: Ex-showroom and On-road prices
- **Performance**: Power (HP), Engine (CC), Mileage
- **Technical**: Fuel Type, Transmission, Seating
- **Additional**: Images, Descriptions

### Admin Car Operations
- Add new car models
- Edit existing car information
- Delete car listings
- Manage car images and descriptions

## 🎨 User Interface

### Design Features
- **Responsive Design**: Works on all device sizes
- **Modern UI**: Bootstrap 5 with custom styling
- **Interactive Elements**: Hover effects, animations
- **Icon Integration**: Font Awesome icons throughout
- **Color Coding**: Consistent color scheme

### View Options
- **Grid View**: Card-based car display
- **List View**: Table-based car display
- **Filtering**: Brand, fuel type, and search filters
- **Sorting**: Organized by brand and name

## 🔧 Configuration

### Environment Variables
The application uses default configurations, but you can customize:

- **Port**: Default port 3000 (configurable via PORT environment variable)
- **Database**: SQLite database in `data/cars.db`
- **Session Secret**: Configurable session secret key

### Database
- **SQLite**: Lightweight, file-based database
- **Auto-creation**: Tables created automatically on first run
- **Default Data**: Admin user created automatically

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Environment Setup
```bash
# Set environment variables (optional)
export PORT=3000
export NODE_ENV=production
```

## 🧪 Testing

The application includes basic client-side validation and error handling. For production use, consider adding:

- Unit tests for models
- Integration tests for routes
- End-to-end testing
- Security testing

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process using port 3000
   lsof -ti:3000 | xargs kill -9
   ```

2. **Database Errors**
   - Delete `data/cars.db` and restart
   - Check file permissions

3. **Dependencies Issues**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### Logs
Check console output for error messages and debugging information.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created with ❤️ for car enthusiasts and developers.

## 🙏 Acknowledgments

- Bootstrap for the responsive UI framework
- Font Awesome for the beautiful icons
- Express.js community for the excellent framework
- SQLite for the lightweight database solution

---

**Happy Car Comparing! 🚗✨**
