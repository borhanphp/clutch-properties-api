# Cloudflare R2 Setup Guide

This guide will help you set up Cloudflare R2 for storing property images in your real estate management system.

## 📋 Table of Contents
1. [What is Cloudflare R2?](#what-is-cloudflare-r2)
2. [Prerequisites](#prerequisites)
3. [Create R2 Bucket](#create-r2-bucket)
4. [Generate API Tokens](#generate-api-tokens)
5. [Configure Environment Variables](#configure-environment-variables)
6. [Testing the Integration](#testing-the-integration)
7. [Public Access Configuration](#public-access-configuration)

---

## 🌟 What is Cloudflare R2?

Cloudflare R2 is an S3-compatible object storage service with:
- **Zero egress fees** - No charges for data transfer out
- **S3-compatible API** - Works with existing S3 tools
- **Global distribution** - Fast access worldwide
- **Competitive pricing** - Pay only for storage and operations

**Perfect for storing property images!**

---

## ✅ Prerequisites

- A Cloudflare account (free tier available)
- Access to Cloudflare Dashboard
- Node.js backend with AWS SDK installed (already done!)

---

## 📦 Step 1: Create R2 Bucket

1. **Log in to Cloudflare Dashboard**
   - Go to https://dash.cloudflare.com/

2. **Navigate to R2**
   - From the sidebar, select **R2**
   - Click **Create bucket**

3. **Configure Bucket**
   - **Bucket name**: `clutch-properties` (or your preferred name)
   - **Location**: Choose closest to your users (or Auto)
   - Click **Create bucket**

4. **Note your Account ID**
   - You can find it in the R2 overview page
   - Format: `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`

---

## 🔑 Step 2: Generate API Tokens

1. **Go to R2 API Tokens**
   - In R2 dashboard, click **Manage R2 API Tokens**
   - Or go to: **R2** → **Overview** → **Manage R2 API Tokens**

2. **Create API Token**
   - Click **Create API token**
   - **Token name**: `clutch-properties-api`
   
3. **Set Permissions**
   - **Permissions**: Select **Admin Read & Write**
   - **Scope**: Select your bucket (`clutch-properties`)
   
4. **Save Credentials**
   - After creation, you'll see:
     - **Access Key ID** (like AWS access key)
     - **Secret Access Key** (like AWS secret key)
   - ⚠️ **IMPORTANT**: Save these immediately! Secret key is shown only once.

---

## 🔧 Step 3: Configure Environment Variables

Add the following to your `backend-properties/.env` file:

```env
# Cloudflare R2 Configuration
R2_ENDPOINT=https://<YOUR_ACCOUNT_ID>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=your_access_key_id_from_step_2
R2_SECRET_ACCESS_KEY=your_secret_access_key_from_step_2
R2_BUCKET_NAME=clutch-properties
R2_PUBLIC_URL=https://your-custom-domain.com
```

### Finding Your Values:

- **R2_ENDPOINT**: Replace `<YOUR_ACCOUNT_ID>` with your Cloudflare account ID
- **R2_ACCESS_KEY_ID**: From Step 2
- **R2_SECRET_ACCESS_KEY**: From Step 2
- **R2_BUCKET_NAME**: The name you chose in Step 1
- **R2_PUBLIC_URL**: See Step 4 for setting this up

---

## 🌐 Step 4: Public Access Configuration

For images to be accessible from your frontend, you need to configure public access:

### Option 1: Custom Domain (Recommended)

1. **Go to your bucket settings**
   - Select your bucket in R2 dashboard
   - Click **Settings** tab

2. **Add Custom Domain**
   - Click **Connect Domain**
   - Enter your domain: `cdn.clutchproperties.com` (or similar)
   - Follow DNS setup instructions
   - SSL is automatically configured by Cloudflare

3. **Update Environment Variable**
   ```env
   R2_PUBLIC_URL=https://cdn.clutchproperties.com
   ```

### Option 2: R2.dev Subdomain (Quick Start)

1. **Enable Public Access**
   - In bucket settings, click **Allow Access**
   - Enable **R2.dev subdomain**

2. **Get Public URL**
   - Format: `https://<BUCKET_NAME>.<ACCOUNT_ID>.r2.dev`
   - Example: `https://clutch-properties.abc123.r2.dev`

3. **Update Environment Variable**
   ```env
   R2_PUBLIC_URL=https://clutch-properties.<YOUR_ACCOUNT_ID>.r2.dev
   ```

⚠️ **Note**: R2.dev subdomains are great for testing but custom domains are recommended for production.

---

## 🧪 Step 5: Testing the Integration

### Test 1: Start Backend Server

```bash
cd backend-properties
npm start
```

Server should start without errors. Check that R2 configuration is loaded.

### Test 2: Upload an Image

Use the admin panel or send a POST request:

```bash
# Replace with your actual admin token and property ID
curl -X POST http://localhost:5000/api/properties/<PROPERTY_ID>/images \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -F "images=@/path/to/image.jpg"
```

### Test 3: Verify Upload

1. **Check API Response**
   - You should get a success response with image URLs

2. **Check R2 Dashboard**
   - Go to your bucket in Cloudflare dashboard
   - You should see uploaded files in the `properties/` folder

3. **Test Image URL**
   - Copy an image URL from the API response
   - Open it in your browser
   - Image should load successfully

---

## 📁 Folder Structure in R2

Images are organized as:

```
clutch-properties/
└── properties/
    ├── 1703012345678-a1b2c3d4e5f6.jpg
    ├── 1703012345679-f6e5d4c3b2a1.jpg
    └── ...
```

Each filename includes:
- Timestamp (milliseconds)
- Random hash (16 characters)
- Original file extension

---

## 🔐 Security Best Practices

1. **API Keys**
   - Never commit `.env` file to Git
   - Use different keys for development/production
   - Rotate keys periodically

2. **Bucket Access**
   - Only enable public access if needed
   - Use signed URLs for sensitive content (future feature)
   - Monitor usage in R2 dashboard

3. **CORS Configuration**
   - If accessing directly from frontend, configure CORS in R2 settings
   - Currently images are uploaded via backend, so not required

---

## 💰 Pricing Information

Cloudflare R2 pricing (as of 2024):

- **Storage**: $0.015/GB/month
- **Class A Operations** (writes): $4.50/million
- **Class B Operations** (reads): $0.36/million
- **Egress**: **FREE** 🎉

**Example**: 1000 properties with 5 images each (5GB total):
- Storage: ~$0.08/month
- Operations: Negligible
- Total: **Less than $1/month**

---

## 🚨 Troubleshooting

### Error: "Failed to upload file to Cloudflare R2"

**Causes:**
1. Incorrect API credentials
2. Wrong endpoint URL
3. Bucket doesn't exist
4. Insufficient permissions

**Solutions:**
1. Double-check all environment variables in `.env`
2. Verify bucket name matches exactly (case-sensitive)
3. Ensure API token has Admin Read & Write permissions
4. Check Cloudflare R2 dashboard for bucket status

### Error: "Image URLs return 404"

**Causes:**
1. Public access not enabled
2. Wrong public URL in `.env`
3. Images not actually uploaded

**Solutions:**
1. Enable R2.dev subdomain or set up custom domain
2. Verify `R2_PUBLIC_URL` is correct
3. Check R2 dashboard to confirm files exist

### Error: "The token '&&' is not a valid statement separator"

This is a Windows PowerShell issue. Use separate commands:
```powershell
cd backend-properties
npm start
```

---

## 🎯 Next Steps

1. ✅ Complete all setup steps above
2. ✅ Test image upload from admin panel
3. ✅ Verify images display on frontend
4. 🔄 Consider setting up custom domain for production
5. 📊 Monitor usage in Cloudflare dashboard

---

## 📚 Additional Resources

- [Cloudflare R2 Documentation](https://developers.cloudflare.com/r2/)
- [R2 Pricing](https://developers.cloudflare.com/r2/pricing/)
- [AWS SDK for JavaScript](https://docs.aws.amazon.com/sdk-for-javascript/)

---

## ✨ Features Implemented

Your backend now supports:

- ✅ **Automatic R2 uploads** - Images uploaded directly to Cloudflare R2
- ✅ **Batch uploads** - Multiple images in one request
- ✅ **Automatic cleanup** - Images deleted from R2 when property is deleted
- ✅ **Unique filenames** - Timestamp + hash prevents conflicts
- ✅ **Error handling** - Graceful failure handling
- ✅ **Memory-efficient** - Uses streaming uploads

---

## 📝 Summary

You've successfully integrated Cloudflare R2! Here's what changed:

1. **New Dependencies**: `@aws-sdk/client-s3`, `@aws-sdk/lib-storage`
2. **New Files**:
   - `config/cloudflare.js` - R2 client configuration
   - `utils/r2Upload.js` - Upload/delete utilities
3. **Updated Files**:
   - `middleware/upload.js` - Now uses memory storage
   - `controllers/propertyController.js` - Uploads to R2

**Need help?** Check the troubleshooting section or reach out to support!

