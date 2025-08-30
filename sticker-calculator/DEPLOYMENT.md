# Deployment Guide - ShaikGraphix Pricing Calculator

## Quick Deployment to Vercel (Recommended)

### Method 1: Vercel Web Interface (Easiest)

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up/Login** with your GitHub, GitLab, or Bitbucket account
3. **Click "New Project"**
4. **Import your repository:**
   - If you have a GitHub repo: Select it from the list
   - If not: Click "Upload" and drag all your files
5. **Configure project:**
   - Project name: `shaikgraphix-calculator`
   - Framework Preset: `Other`
   - Root Directory: `./` (leave as default)
6. **Click "Deploy"**

### Method 2: Vercel CLI (Alternative)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts:**
   - Login to Vercel
   - Set project name
   - Confirm deployment

## Your Website Structure

After deployment, your website will have these URLs:

- **Main Landing Page:** `https://your-domain.vercel.app/`
- **Sticker Calculator:** `https://your-domain.vercel.app/stickers`
- **Business Card Calculator:** `https://your-domain.vercel.app/business-cards`
- **Order Form:** `https://your-domain.vercel.app/order-form.html`

## Features Included

✅ **Sticker Calculator** with fixed 2mm spacing
✅ **Business Card Calculator** with detailed product descriptions
✅ **Order Form** with WhatsApp integration
✅ **Design File Upload** functionality
✅ **Business Details** collection (optional)
✅ **Custom Design Service** messaging
✅ **Responsive Design** for all devices

## WhatsApp Integration

Your WhatsApp number (+916383941712) is configured to receive orders automatically.

## Custom Domain (Optional)

After deployment, you can add a custom domain:
1. Go to your Vercel dashboard
2. Select your project
3. Go to "Settings" → "Domains"
4. Add your custom domain

## File Structure

```
├── landing.html          # Main landing page
├── index.html           # Sticker calculator
├── visiting-card.html   # Business card calculator
├── order-form.html      # Order form with WhatsApp
├── app.js              # Sticker calculator logic
├── style.css           # Shared styles
├── vercel.json         # Deployment configuration
├── assets/
│   ├── logo.png        # Company logo
│   └── logo.svg        # Fallback logo
└── README.md           # Documentation
```

## Support

If you need help with deployment, contact Vercel support or refer to their documentation at [vercel.com/docs](https://vercel.com/docs).
