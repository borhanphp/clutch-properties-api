# Super Admin Usage Guide

## Overview
The super admin has the highest level of access in the system and can create admin and agent users who cannot register themselves through the public registration endpoint.

## Your Super Admin Credentials
```
Email: superadmin@clutchproperties.com
Password: SuperAdmin@123 (⚠️ Change this immediately after first login!)
```

## Authentication Token
After logging in, you received a token in the response. Use this token in the `Authorization` header for all protected requests:

```
Authorization: Bearer YOUR_TOKEN_HERE
```

## Creating Admin and Agent Users

### Endpoint
```
POST /api/superadmin/create-user
```

### Headers
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_SUPERADMIN_TOKEN"
}
```

### Request Body

#### Creating an Admin
```json
{
  "name": "Admin Name",
  "email": "admin@example.com",
  "password": "securepassword123",
  "role": "admin",
  "phone": "1234567890"
}
```

#### Creating an Agent
```json
{
  "name": "Agent Name",
  "email": "agent@example.com",
  "password": "securepassword123",
  "role": "agent",
  "phone": "9876543210"
}
```

### Example Using cURL

#### Create Admin
```bash
curl -X POST http://localhost:5000/api/superadmin/create-user \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "John Admin",
    "email": "john.admin@clutchproperties.com",
    "password": "AdminPass123!",
    "role": "admin",
    "phone": "5551234567"
  }'
```

#### Create Agent
```bash
curl -X POST http://localhost:5000/api/superadmin/create-user \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Jane Agent",
    "email": "jane.agent@clutchproperties.com",
    "password": "AgentPass123!",
    "role": "agent",
    "phone": "5559876543"
  }'
```

### Example Using Postman

1. **Set Request Type**: POST
2. **URL**: `http://localhost:5000/api/superadmin/create-user`
3. **Headers**:
   - Key: `Content-Type`, Value: `application/json`
   - Key: `Authorization`, Value: `Bearer YOUR_TOKEN`
4. **Body** (raw JSON):
   ```json
   {
     "name": "New Admin",
     "email": "newadmin@example.com",
     "password": "password123",
     "role": "admin",
     "phone": "1234567890"
   }
   ```
5. **Click Send**

### Example Using JavaScript (Fetch API)

```javascript
const createUser = async (userData) => {
  const token = 'YOUR_SUPERADMIN_TOKEN';
  
  try {
    const response = await fetch('http://localhost:5000/api/superadmin/create-user', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(userData)
    });
    
    const data = await response.json();
    console.log('User created:', data);
    return data;
  } catch (error) {
    console.error('Error creating user:', error);
  }
};

// Create an admin
createUser({
  name: 'Admin User',
  email: 'admin@example.com',
  password: 'securepass123',
  role: 'admin',
  phone: '1234567890'
});

// Create an agent
createUser({
  name: 'Agent User',
  email: 'agent@example.com',
  password: 'securepass123',
  role: 'agent',
  phone: '9876543210'
});
```

## Success Response
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Admin Name",
    "email": "admin@example.com",
    "role": "admin",
    "phone": "1234567890",
    "createdAt": "...",
    "token": "..."
  }
}
```

## User Role Hierarchy

```
Super Admin (superadmin)
    ↓
Admin (admin) - Can manage properties, users, inquiries
    ↓
Agent (agent) - Can manage properties and respond to inquiries
    ↓
Buyer/Renter (buyer/renter) - Regular users
```

### Role Permissions

| Action | Super Admin | Admin | Agent | Buyer/Renter |
|--------|-------------|-------|-------|--------------|
| Create Admin/Agent | ✅ | ❌ | ❌ | ❌ |
| Manage All Properties | ✅ | ✅ | ✅* | ❌ |
| Manage All Users | ✅ | ✅ | ❌ | ❌ |
| Manage Inquiries | ✅ | ✅ | ✅ | ❌ |
| View/Save Favorites | ✅ | ✅ | ✅ | ✅ |
| Submit Contact Requests | ✅ | ✅ | ✅ | ✅ |

*Agents can only manage their own properties

## Security Notes

1. **Change Default Password**: Immediately change the super admin password after first login
2. **Secure Token Storage**: Store the authentication token securely
3. **Token Expiration**: Tokens expire after 30 days by default
4. **HTTPS**: Always use HTTPS in production
5. **Environment Variables**: Never commit sensitive credentials to version control

## Next Steps

1. Login as super admin (✅ Already done!)
2. Create admin users for your team
3. Create agent users for property listings
4. Admins and agents can then login and perform their respective tasks
5. Regular users (buyers/renters) can register themselves through the public registration endpoint

## Testing Your Setup

### Step 1: Login as Super Admin (✅ Done)
```bash
POST /api/auth/login
Body: { "email": "superadmin@clutchproperties.com", "password": "SuperAdmin@123" }
```

### Step 2: Create an Admin
```bash
POST /api/superadmin/create-user
Authorization: Bearer YOUR_TOKEN
Body: { "name": "Test Admin", "email": "testadmin@test.com", "password": "test123", "role": "admin" }
```

### Step 3: Login as the New Admin
```bash
POST /api/auth/login
Body: { "email": "testadmin@test.com", "password": "test123" }
```

### Step 4: Test Admin Permissions
The admin can now:
- Manage properties
- View and manage users
- Respond to inquiries
- Access admin panel

## Troubleshooting

### "Not authorized to access this route"
- Make sure you're using the correct token
- Verify the token hasn't expired
- Check that the user has the correct role

### "User already exists"
- Try a different email address
- Check if the user was created previously

### "Token expired"
- Login again to get a new token

## Support

For issues or questions, refer to:
- `backend-properties/README.md` - Backend API documentation
- `CREATE_SUPERADMIN.md` - Super admin creation guide
- `PROJECT_ARCHITECTURE.md` - Overall project structure

