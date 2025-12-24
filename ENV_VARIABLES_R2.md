# Environment Variables for Cloudflare R2

Add these environment variables to your `backend-properties/.env` file:

```env
# Cloudflare R2 Configuration
R2_ENDPOINT=https://<YOUR_ACCOUNT_ID>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=your_r2_access_key_id
R2_SECRET_ACCESS_KEY=your_r2_secret_access_key
R2_BUCKET_NAME=clutch-properties
R2_PUBLIC_URL=https://your-bucket-name.<YOUR_ACCOUNT_ID>.r2.dev
```

## 📋 Quick Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `R2_ENDPOINT` | R2 API endpoint with your account ID | `https://abc123.r2.cloudflarestorage.com` |
| `R2_ACCESS_KEY_ID` | API access key from Cloudflare | `a1b2c3d4e5f6g7h8i9j0` |
| `R2_SECRET_ACCESS_KEY` | API secret key from Cloudflare | `xyzABC123DEF456GHI789JKL` |
| `R2_BUCKET_NAME` | Name of your R2 bucket | `clutch-properties` |
| `R2_PUBLIC_URL` | Public URL for accessing images | `https://cdn.clutchproperties.com` |

## 🚀 Quick Start

1. **Create Cloudflare R2 bucket** at https://dash.cloudflare.com/
2. **Generate API token** with Admin Read & Write permissions
3. **Enable public access** via custom domain or R2.dev subdomain
4. **Add variables** to your `.env` file
5. **Restart backend** server: `npm start`

## 📚 Full Setup Guide

For detailed step-by-step instructions, see [CLOUDFLARE_R2_SETUP.md](./CLOUDFLARE_R2_SETUP.md)

## ✅ How to Verify

After adding environment variables and restarting:

1. Check server logs - should start without errors
2. Upload an image via admin panel
3. Verify image appears in R2 dashboard
4. Test image URL in browser

## ⚠️ Important Notes

- Never commit your `.env` file to Git
- Keep your API keys secure
- Use different keys for development and production
- R2.dev subdomains are for testing; use custom domain in production

