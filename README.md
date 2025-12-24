# Clutch Properties - Backend API

RESTful API for the Clutch Properties real estate management system. Built with Node.js, Express, and MongoDB.

## Features

- 🔐 **JWT Authentication** - Secure user authentication with role-based access
- 🏠 **Property Management** - CRUD operations for property listings
- 💖 **Favorites System** - Users can save favorite properties
- 💬 **Contact Requests** - Inquiry management system
- 👥 **User Management** - Admin panel for user administration
- 📸 **Image Upload** - Multi-file upload for property images
- 🔍 **Advanced Search** - Filter properties by multiple criteria
- 📊 **Statistics** - Dashboard analytics endpoints
- ✅ **Input Validation** - Request validation with express-validator
- 🛡️ **Error Handling** - Centralized error handling middleware

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 4.18+
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken) + bcrypt
- **File Upload**: Multer
- **Validation**: express-validator
- **Security**: CORS, bcryptjs
- **Dev Tools**: Nodemon, Morgan (logging)

## Prerequisites

- Node.js 18+ installed
- MongoDB installed and running (or MongoDB Atlas account)
- npm or yarn package manager

## Getting Started

### 1. Install Dependencies

```bash
cd backend-properties
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/clutch-properties

# JWT Secret (change this!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars

# JWT Expiration
JWT_EXPIRE=30d

# Frontend URLs (for CORS)
FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:3002

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### 3. Create Uploads Directory

```bash
mkdir uploads
```

### 4. Start MongoDB

Make sure MongoDB is running:

```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

### 5. Run the Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The API will be running on `http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/me` | Private | Get current user |

### Properties

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/properties` | Public | Get all properties (with filters) |
| GET | `/api/properties/:id` | Public | Get single property |
| POST | `/api/properties` | Agent/Admin | Create property |
| PUT | `/api/properties/:id` | Agent/Admin | Update property |
| DELETE | `/api/properties/:id` | Admin | Delete property |
| POST | `/api/properties/:id/images` | Agent/Admin | Upload property images |
| GET | `/api/properties/stats` | Agent/Admin | Get property statistics |

### Favorites

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/favorites` | Private | Get user's favorites |
| POST | `/api/favorites` | Private | Add to favorites |
| DELETE | `/api/favorites/:id` | Private | Remove from favorites |

### Contact Requests

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/contact` | Agent/Admin | Get all inquiries |
| GET | `/api/contact/:id` | Agent/Admin | Get single inquiry |
| POST | `/api/contact` | Public/Private | Create inquiry |
| PUT | `/api/contact/:id` | Agent/Admin | Update inquiry status |
| GET | `/api/contact/stats` | Agent/Admin | Get inquiry statistics |

### Users (Admin Only)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users` | Admin | Get all users |
| GET | `/api/users/:id` | Admin | Get single user |
| PUT | `/api/users/:id` | Admin | Update user |
| DELETE | `/api/users/:id` | Admin | Delete user |
| GET | `/api/users/stats` | Admin | Get user statistics |

## API Request Examples

### Register User

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "buyer",
  "phone": "+1234567890"
}
```

### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Create Property

```bash
POST /api/properties
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Modern Downtown Apartment",
  "description": "Beautiful 2-bedroom apartment...",
  "type": "rent",
  "price": 2500,
  "location": {
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "bedrooms": 2,
  "bathrooms": 2,
  "area": 1200,
  "amenities": ["Parking", "Gym", "Pool"],
  "status": "available",
  "featured": true
}
```

### Search Properties

```bash
GET /api/properties?type=rent&city=New York&minPrice=1000&maxPrice=3000&bedrooms=2

Query Parameters:
- type: rent | sale
- status: available | sold | rented
- city: string
- state: string
- minPrice: number
- maxPrice: number
- bedrooms: number
- bathrooms: number
- search: string
- page: number (default: 1)
- limit: number (default: 10)
```

### Upload Property Images

```bash
POST /api/properties/:id/images
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: multipart/form-data

images: [file1, file2, file3]
```

### Add to Favorites

```bash
POST /api/favorites
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "propertyId": "property_id_here"
}
```

### Create Contact Request

```bash
POST /api/contact
Content-Type: application/json

{
  "propertyId": "property_id_here",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1234567890",
  "message": "I'm interested in this property"
}
```

## Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

### User Roles

- **buyer/renter**: Can view properties, save favorites, create inquiries
- **agent**: Can create/update properties, view inquiries
- **admin**: Full access to all routes including user management

## Response Format

### Success Response

```json
{
  "success": true,
  "data": { ... },
  "count": 10,  // Optional for list endpoints
  "total": 100  // Optional for paginated endpoints
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description here"
}
```

## Database Models

### User
- name, email, password (hashed)
- role (buyer/renter/agent/admin)
- phone, status
- timestamps

### Property
- title, description
- type (rent/sale), price
- location (address, city, state, zipCode, coordinates)
- bedrooms, bathrooms, area
- amenities[], images[]
- status (available/sold/rented)
- featured, views
- agent (ref: User)
- timestamps

### Favorite
- user (ref: User)
- property (ref: Property)
- timestamps

### ContactRequest
- property (ref: Property)
- user (ref: User, optional)
- name, email, phone, message
- status (pending/contacted/closed)
- timestamps

## File Upload

### Configuration
- Max file size: 5MB (configurable)
- Allowed formats: Images only (jpg, png, gif, etc.)
- Storage: Local filesystem (`./uploads`)
- Multiple files: Up to 10 images per upload

### Uploaded Files
Files are accessible at: `http://localhost:5000/uploads/filename.jpg`

## Development

### Run in Development Mode

```bash
npm run dev
```

Uses nodemon for auto-restart on file changes.

### API Testing

Use tools like:
- **Postman**: Import endpoints and test
- **Thunder Client** (VS Code): Test within editor
- **curl**: Command-line testing

### Logging

Morgan middleware logs all requests in development mode:

```
GET /api/properties 200 45.123 ms
POST /api/auth/login 200 234.567 ms
```

## Production Deployment

### Environment Setup

1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Use MongoDB Atlas or production database
4. Configure proper CORS origins
5. Set up file storage (AWS S3, Cloudinary, etc.)

### Deployment Platforms

- **Railway**: Easy Node.js + MongoDB deployment
- **Render**: Free tier available
- **Heroku**: Classic platform
- **DigitalOcean**: VPS option
- **AWS EC2**: Full control

### Database

- **MongoDB Atlas**: Cloud MongoDB (recommended)
- **Self-hosted**: MongoDB on VPS

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token authentication
- Role-based authorization
- Input validation
- CORS configuration
- Error handling without exposing internals
- File type validation for uploads

## Error Handling

Centralized error handling catches:
- Mongoose validation errors
- Cast errors (invalid ObjectId)
- Duplicate key errors
- Custom errors

## Testing

```bash
npm test
```

(Tests to be implemented)

## Project Structure

```
backend-properties/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── propertyController.js
│   ├── favoriteController.js
│   ├── contactController.js
│   └── userController.js
├── middleware/
│   ├── auth.js             # JWT & authorization
│   ├── error.js            # Error handler
│   └── upload.js           # Multer config
├── models/
│   ├── User.js
│   ├── Property.js
│   ├── Favorite.js
│   └── ContactRequest.js
├── routes/
│   ├── auth.js
│   ├── properties.js
│   ├── favorites.js
│   ├── contact.js
│   └── users.js
├── uploads/                 # Uploaded files
├── .env                     # Environment variables
├── .gitignore
├── package.json
├── README.md
└── server.js               # Entry point
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify network connectivity

### JWT Error
- Check `JWT_SECRET` is set
- Verify token format: `Bearer TOKEN`
- Token may be expired

### File Upload Error
- Check `uploads/` directory exists
- Verify file size < `MAX_FILE_SIZE`
- Ensure file is an image

### CORS Error
- Verify `FRONTEND_URL` and `ADMIN_URL` in `.env`
- Check cors configuration in `server.js`

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## License

MIT

## Support

For issues or questions:
- Email: support@clutchproperties.com
- Create an issue in the repository

---

Built with ❤️ using Node.js, Express, and MongoDB

