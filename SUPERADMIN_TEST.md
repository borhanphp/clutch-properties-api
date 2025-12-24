# Super Admin Testing Guide

## ✅ Step 1: Super Admin Login - COMPLETED

You've successfully logged in as super admin! Here's your login response:

```json
{
    "success": true,
    "data": {
        "_id": "694a692dd652178eb5520b2b",
        "name": "Super Admin",
        "email": "superadmin@clutchproperties.com",
        "role": "superadmin",
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NGE2OTJkZDY1MjE3OGViNTUyMGIyYiIsImlhdCI6MTc2NjQ4NDMzMSwiZXhwIjoxNzY5MDc2MzMxfQ.dF6yn8GUKXKo7EyMnNyLJpPQwim0wfxIa9HrognY4CE"
    }
}
```

**Save this token!** You'll need it for the next steps.

---

## 🎯 Step 2: Create an Admin User

### Using cURL (Windows PowerShell):
```powershell
$token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NGE2OTJkZDY1MjE3OGViNTUyMGIyYiIsImlhdCI6MTc2NjQ4NDMzMSwiZXhwIjoxNzY5MDc2MzMxfQ.dF6yn8GUKXKo7EyMnNyLJpPQwim0wfxIa9HrognY4CE"

Invoke-RestMethod -Uri "http://localhost:5000/api/superadmin/create-user" -Method POST -Headers @{
    "Content-Type" = "application/json"
    "Authorization" = "Bearer $token"
} -Body (@{
    name = "John Admin"
    email = "john.admin@clutchproperties.com"
    password = "Admin@123"
    role = "admin"
    phone = "5551234567"
} | ConvertTo-Json)
```

### Using Postman:
1. **Method**: POST
2. **URL**: `http://localhost:5000/api/superadmin/create-user`
3. **Headers**:
   - `Content-Type`: `application/json`
   - `Authorization`: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NGE2OTJkZDY1MjE3OGViNTUyMGIyYiIsImlhdCI6MTc2NjQ4NDMzMSwiZXhwIjoxNzY5MDc2MzMxfQ.dF6yn8GUKXKo7EyMnNyLJpPQwim0wfxIa9HrognY4CE`
4. **Body** (raw JSON):
```json
{
  "name": "John Admin",
  "email": "john.admin@clutchproperties.com",
  "password": "Admin@123",
  "role": "admin",
  "phone": "5551234567"
}
```

### Expected Response:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Admin",
    "email": "john.admin@clutchproperties.com",
    "role": "admin",
    "phone": "5551234567",
    "createdAt": "...",
    "token": "..."
  }
}
```

---

## 🎯 Step 3: Create an Agent User

### Using cURL (Windows PowerShell):
```powershell
$token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NGE2OTJkZDY1MjE3OGViNTUyMGIyYiIsImlhdCI6MTc2NjQ4NDMzMSwiZXhwIjoxNzY5MDc2MzMxfQ.dF6yn8GUKXKo7EyMnNyLJpPQwim0wfxIa9HrognY4CE"

Invoke-RestMethod -Uri "http://localhost:5000/api/superadmin/create-user" -Method POST -Headers @{
    "Content-Type" = "application/json"
    "Authorization" = "Bearer $token"
} -Body (@{
    name = "Jane Agent"
    email = "jane.agent@clutchproperties.com"
    password = "Agent@123"
    role = "agent"
    phone = "5559876543"
} | ConvertTo-Json)
```

### Using Postman:
1. **Method**: POST
2. **URL**: `http://localhost:5000/api/superadmin/create-user`
3. **Headers**:
   - `Content-Type`: `application/json`
   - `Authorization`: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NGE2OTJkZDY1MjE3OGViNTUyMGIyYiIsImlhdCI6MTc2NjQ4NDMzMSwiZXhwIjoxNzY5MDc2MzMxfQ.dF6yn8GUKXKo7EyMnNyLJpPQwim0wfxIa9HrognY4CE`
4. **Body** (raw JSON):
```json
{
  "name": "Jane Agent",
  "email": "jane.agent@clutchproperties.com",
  "password": "Agent@123",
  "role": "agent",
  "phone": "5559876543"
}
```

### Expected Response:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Jane Agent",
    "email": "jane.agent@clutchproperties.com",
    "role": "agent",
    "phone": "5559876543",
    "createdAt": "...",
    "token": "..."
  }
}
```

---

## 🎯 Step 4: Test Admin Login

### Using Postman or PowerShell:
```json
POST http://localhost:5000/api/auth/login

Body:
{
  "email": "john.admin@clutchproperties.com",
  "password": "Admin@123"
}
```

**Expected**: You should receive a token and can now perform admin actions!

---

## 🎯 Step 5: Test Agent Login

### Using Postman or PowerShell:
```json
POST http://localhost:5000/api/auth/login

Body:
{
  "email": "jane.agent@clutchproperties.com",
  "password": "Agent@123"
}
```

**Expected**: You should receive a token and can now perform agent actions!

---

## 🔒 Security Tests

### Test 1: Regular users cannot create admins
Try to register a regular user and then use their token to create an admin:

```json
POST /api/auth/register
Body: {
  "name": "Regular User",
  "email": "user@example.com",
  "password": "User@123",
  "role": "buyer"
}
```

Then try to use the regular user's token to create an admin:
```json
POST /api/superadmin/create-user
Authorization: Bearer <regular-user-token>
Body: {
  "name": "Fake Admin",
  "email": "fake@admin.com",
  "password": "test123",
  "role": "admin"
}
```

**Expected**: Should return `403 Forbidden` - "User role buyer is not authorized to access this route"

### Test 2: Cannot register as admin through public registration
```json
POST /api/auth/register
Body: {
  "name": "Hacker",
  "email": "hacker@example.com",
  "password": "Test@123",
  "role": "admin"
}
```

**Expected**: Should return `400 Bad Request` - "Cannot register as admin or superadmin through this endpoint"

---

## ✅ Success Checklist

- [x] Super admin logged in successfully
- [ ] Created an admin user using super admin token
- [ ] Created an agent user using super admin token
- [ ] Admin user can login successfully
- [ ] Agent user can login successfully
- [ ] Regular users cannot create admins (security test passed)
- [ ] Cannot register as admin through public endpoint (security test passed)

---

## Next Steps

Once you've completed the tests above:

1. **Admin Panel**: Login to the admin panel using the admin credentials
2. **Property Management**: Admins and agents can add, edit, and delete properties
3. **User Management**: Admins can manage all users
4. **Frontend**: Regular users can browse properties and submit inquiries

---

## Quick Reference

### Created Users:

| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@clutchproperties.com | SuperAdmin@123 |
| Admin (to be created) | john.admin@clutchproperties.com | Admin@123 |
| Agent (to be created) | jane.agent@clutchproperties.com | Agent@123 |

### API Endpoints:

| Endpoint | Method | Auth Required | Role |
|----------|--------|---------------|------|
| `/api/auth/login` | POST | No | All |
| `/api/auth/register` | POST | No | All (except admin/superadmin) |
| `/api/superadmin/create-user` | POST | Yes | Super Admin only |
| `/api/properties` | GET | No | All |
| `/api/properties` | POST | Yes | Admin, Agent |
| `/api/users` | GET | Yes | Admin, Super Admin |

---

## Troubleshooting

### "Invalid credentials"
- Double-check the email and password
- Make sure you created the user first

### "Not authorized to access this route"
- Verify you're using the correct token
- Check that the token hasn't expired
- Ensure the user has the correct role

### "User already exists"
- Try a different email address
- Check if the user was created in a previous test

---

**Need help?** Check the `SUPERADMIN_USAGE_GUIDE.md` for detailed documentation.

