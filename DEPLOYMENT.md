# QImaker - Deployment Guide to Vercel

## Quick Start - Deploy to Vercel in 3 Steps

### Step 1: Push to GitHub

First, create a GitHub repository and push the code:

```bash
# Create a new repository on GitHub: https://github.com/new
# Then run these commands:

git remote add origin https://github.com/YOUR_USERNAME/qimaker.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 2: Import Project to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New"** → **"Project"**
3. Select **"Import Git Repository"**
4. Paste your GitHub repository URL
5. Click **"Import"**

### Step 3: Configure and Deploy

1. **Framework**: Vite (auto-detected)
2. **Build Command**: `npm run build`
3. **Output Directory**: `dist`
4. **Install Command**: `npm install`
5. Click **"Deploy"**

That's it! Your QImaker app will be deployed automatically.

---

## Alternative: Direct Deployment with Vercel CLI

If you prefer using the command line:

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from your project directory
vercel
```

Follow the prompts to connect your account and deploy.

---

## Environment Variables (if needed)

If you need to add environment variables:

1. Go to your Vercel project dashboard
2. Click **"Settings"** → **"Environment Variables"**
3. Add variables as needed
4. Redeploy

---

## Features Included

✅ **Invoice & Proforma Management** - Create and manage invoices and proformas  
✅ **Client Management** - Add, edit, and organize client information  
✅ **Items Management** - Manage products/services with HSN numbers  
✅ **Professional PDF Generation** - Download invoices as formatted PDFs  
✅ **Dynamic Amount in Words** - Automatic rupee conversion  
✅ **Round-off Calculation** - Automatic rounding adjustments  
✅ **Bank Details Management** - Configure bank information in settings  
✅ **Responsive Design** - Works on desktop and mobile  
✅ **Local Storage** - All data is stored locally in the browser  

---

## Project Structure

```
qimaker/
├── src/
│   ├── components/        # React components
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   └── index.jsx         # App entry point
├── index.html            # HTML template
├── package.json          # Dependencies
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS config
└── vercel.json           # Vercel deployment config
```

---

## After Deployment

Once deployed:

1. Your app will be available at a Vercel URL (e.g., `https://qimaker.vercel.app`)
2. Every push to GitHub will automatically redeploy
3. You can see deployment logs in the Vercel dashboard

---

## Troubleshooting

**Build fails?**
- Check that `npm install` completes successfully locally
- Verify all dependencies are in `package.json`
- Check build output in Vercel dashboard

**App doesn't work after deployment?**
- Check browser console for errors (F12)
- Verify all imports are correct
- Ensure environment variables are set if needed

**Need help?**
- Visit [Vercel Documentation](https://vercel.com/docs)
- Check [Vite Documentation](https://vitejs.dev/)

---

## Deployment Status

Your QImaker application is ready to deploy! The project includes:

- ✅ Git repository initialized
- ✅ Vercel configuration file created
- ✅ All dependencies specified in package.json
- ✅ Build scripts configured
- ✅ Production-ready code

**Next Step**: Push to GitHub and import to Vercel (see Steps 1-2 above)
