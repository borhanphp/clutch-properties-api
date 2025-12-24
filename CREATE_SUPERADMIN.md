# Super Admin Setup Guide

## User Role Hierarchy

```
Super Admin (Full Access)
    ↓
Admin (Manage properties, users, inquiries)
    ↓
Agent (Manage own properties, view inquiries)
    ↓
Buyer/Renter (Browse, favorite, inquire)
```

## Create Super Admin

### Step 1: Run the Creation Script

```bash
cd backend-properties
npm run create-superadmin
```

This will create a super admin account with these credentials:

```
Email: superadmin@clutchproperties.com
Password: SuperAdmin@123
Role: superadmin
```

### Step 2: Login as Super Admin

**Via Admin Panel:**
1. Go to http://localhost:3001
2. Login with super admin credentials
3. You'll have full access to all features

**Via API:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "superadmin@clutchproperties.com",
    "password": "SuperAdmin@123"
  }'
```

Save the JWT token from the response.

## Create Admin or Agent Accounts

### Option 1: Via API (Recommended)

**Create Admin:**
```bash
TOKEN="your_superadmin_jwt_token_here"

curl -X POST http://localhost:5000/api/superadmin/create-user \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Admin User",
    "email": "admin@clutchproperties.com",
    "password": "Admin@123",
    "role": "admin",
    "phone": "+1 (555) 100-0001"
  }'
```

**Create Agent:**
```bash
TOKEN="your_superadmin_jwt_token_here"

curl -X POST http://localhost:5000/api/superadmin/create-user \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Agent User",
    "email": "agent@realestate.com",
    "password": "Agent@123",
    "role": "agent",
    "phone": "+1 (555) 200-0001"
  }'
```

### Option 2: Via Admin Panel UI

Add this feature to the admin panel users page:

1. Login as super admin
2. Go to Users page
3. Click "Add New User"
4. Select role (admin/agent)
5. Fill in details
6. Submit

## Role Permissions

### Super Admin
- ✅ Create/edit/delete admin and agent accounts
- ✅ Full access to all properties
- ✅ Full access to all inquiries
- ✅ Full access to all users
- ✅ System settings and configuration

### Admin
- ✅ Manage all properties
- ✅ Manage all inquiries
- ✅ View all users
- ✅ Edit user roles (except superadmin)
- ❌ Cannot create admin/agent accounts
- ❌ Cannot delete super admin

### Agent
- ✅ Create/edit own properties
- ✅ View inquiries for own properties
- ✅ View own profile
- ❌ Cannot access user management
- ❌ Cannot edit other agents' properties

### Buyer/Renter
- ✅ Browse properties
- ✅ Save favorites
- ✅ Submit inquiries
- ✅ View own dashboard
- ❌ No admin access

## Security Features

1. **Super Admin Protection**
   - Cannot be created via API
   - Must use seed script
   - Only one super admin recommended

2. **Role Restrictions**
   - Public registration only creates buyers/renters
   - Admin/Agent creation requires super admin auth
   - Role hierarchy enforced in middleware

3. **Automatic Permissions**
   - Super admin bypasses all role checks
   - Middleware automatically grants super admin access

## API Endpoints

### Super Admin Only
```
POST /api/superadmin/create-user  - Create admin or agent
```

### Admin & Super Admin
```
GET    /api/users                  - List all users
PUT    /api/users/:id              - Update user
DELETE /api/users/:id              - Delete user (not superadmin)
```

### Agent, Admin & Super Admin
```
GET    /api/properties             - List properties
POST   /api/properties             - Create property
PUT    /api/properties/:id         - Update property
GET    /api/contact                - View inquiries
```

## Testing Super Admin

### 1. Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "superadmin@clutchproperties.com",
    "password": "SuperAdmin@123"
  }'
```

### 2. Test Create Admin
```bash
# Use token from step 1
curl -X POST http://localhost:5000/api/superadmin/create-user \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Test Admin",
    "email": "testadmin@test.com",
    "password": "Test@123",
    "role": "admin"
  }'
```

### 3. Test Permissions
```bash
# Super admin can access anything
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer YOUR_SUPERADMIN_TOKEN"

# Try with regular admin token (should work)
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Try to create admin with agent token (should fail)
curl -X POST http://localhost:5000/api/superadmin/create-user \
  -H "Authorization: Bearer AGENT_TOKEN"
  # Returns 403 Forbidden
```

## Best Practices

1. **Change Default Password**
   - Login immediately and change password
   - Use strong password

2. **Limit Super Admin Accounts**
   - Keep only one super admin
   - Create admins for daily operations

3. **Use Appropriate Roles**
   - Admin: For trusted staff with full access
   - Agent: For property managers
   - Buyer/Renter: For customers

4. **Audit Trail**
   - Log all super admin actions
   - Monitor admin/agent creations
   - Review user role changes

## Troubleshooting

### Super Admin Already Exists
If you run the seed script again, it will tell you super admin exists and show the email.

### Forgot Super Admin Password
Run MongoDB command to reset:
```javascript
use clutch-properties
db.users.updateOne(
  { email: "superadmin@clutchproperties.com" },
  { $set: { password: "$2a$10$hashedpasswordhere" } }
)
```

Or delete and recreate:
```javascript
db.users.deleteOne({ email: "superadmin@clutchproperties.com" })
```
Then run seed script again.

### Cannot Create Admin/Agent
- Verify you're logged in as super admin
- Check token is valid
- Ensure Authorization header is correct

---

**Important**: Keep super admin credentials secure and change the default password immediately after first login!

