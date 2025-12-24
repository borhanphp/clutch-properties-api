# Cloudflare R2 - Quick Start Guide 🚀

Get your property images on Cloudflare R2 in 5 minutes!

---

## Step 1: Create R2 Bucket (2 minutes)

1. Go to https://dash.cloudflare.com/
2. Click **R2** in sidebar
3. Click **Create bucket**
4. Name: `clutch-properties`
5. Click **Create**

✅ Note your **Account ID** from the URL

---

## Step 2: Get API Credentials (2 minutes)

1. In R2 dashboard → **Manage R2 API Tokens**
2. Click **Create API token**
3. Name: `clutch-properties-api`
4. Permissions: **Admin Read & Write**
5. Scope: Select `clutch-properties` bucket
6. Click **Create**

✅ **Save these immediately:**
- Access Key ID
- Secret Access Key

---

## Step 3: Enable Public Access (1 minute)

1. Click on your `clutch-properties` bucket
2. Go to **Settings** tab
3. Click **Allow Access**
4. Enable **R2.dev subdomain**

✅ Your public URL: `https://clutch-properties.<ACCOUNT_ID>.r2.dev`

---

## Step 4: Configure Backend (1 minute)

Add to `backend-properties/.env`:

```env
R2_ENDPOINT=https://<ACCOUNT_ID>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=<your_access_key_from_step_2>
R2_SECRET_ACCESS_KEY=<your_secret_key_from_step_2>
R2_BUCKET_NAME=clutch-properties
R2_PUBLIC_URL=https://clutch-properties.<ACCOUNT_ID>.r2.dev
```

**Replace `<ACCOUNT_ID>` with your actual account ID from Step 1!**

---

## Step 5: Restart & Test (1 minute)

```bash
cd backend-properties
npm start
```

Test upload:
1. Open admin panel: http://localhost:3001
2. Add a new property with images
3. Check R2 dashboard - images should appear!

---

## ✅ Done!

Your property images are now stored on Cloudflare R2!

**Next Steps:**
- 📖 Read [CLOUDFLARE_R2_SETUP.md](./CLOUDFLARE_R2_SETUP.md) for detailed info
- 🔒 Set up custom domain for production
- 📊 Monitor usage in Cloudflare dashboard

**Having issues?** See troubleshooting in [CLOUDFLARE_R2_SETUP.md](./CLOUDFLARE_R2_SETUP.md)

