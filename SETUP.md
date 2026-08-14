# QNTNmaker - Complete Setup Guide

## Step-by-Step Installation

### 1. Prerequisites Check

Make sure you have the following installed:

```bash
# Check Node.js version (should be v16+)
node --version

# Check npm version (should be v8+)
npm --version
```

If not installed, download from https://nodejs.org/

### 2. Install Dependencies

```bash
npm install
```

This installs:
- React 18.2.0
- React DOM 18.2.0
- Vite 5.0.8
- Tailwind CSS 3.3.6
- Lucide React 0.344.0
- html2pdf.js 0.10.1
- date-fns 3.0.0
- uuid 9.0.1

### 3. Start Development Server

```bash
npm run dev
```

Output will show:
```
  VITE v5.0.8  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Open http://localhost:5173/ in your browser.

### 4. First Time Setup

**Initial Settings:**
1. Click "Settings" in the navigation
2. Fill in your business information:
   - Business Name
   - Email
   - Phone
   - Address
   - Tax ID (optional)
   - Upload Logo (optional)
3. Click "Save Settings"

Now your information will auto-populate on new documents!

## Features Tour

### Creating a Quotation

1. Click "New Quotation" button
2. Fill in client details
3. Add line items (click "Add Line Item")
4. For each item:
   - Description (what you're selling)
   - Quantity
   - Unit Price
   - Tax Rate (%)
5. Optionally add discount and notes
6. Click "Show Preview" to see the PDF preview
7. Click "Download PDF" to export
8. Click "Save Quotation" to store

### Creating an Invoice

Same as quotation, but:
- Change status to "Sent" or "Paid"
- Use "Convert to Invoice" button on quotations for quick conversion

### PDF Preview

- Shows exactly how the PDF will look
- Includes your business logo (if uploaded)
- Professional formatting
- Ready for printing or emailing

### Dashboard

Shows:
- Total value of quotations and invoices
- Number of paid/pending items
- Recent documents list
- Quick edit/delete actions

## Customization Guide

### Change Color Scheme

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: "#4f46e5",    // Change primary color
      secondary: "#6b7280",
      success: "#10b981",
      warning: "#f59e0b",
      danger: "#ef4444",
    },
  },
},
```

### Modify Document Layout

Edit `src/utils/pdfGenerator.js`:
- Adjust padding, fonts, colors
- Add/remove sections
- Customize heading styles

### Add Custom Fonts

In `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');

@layer base {
  body {
    @apply font-[Your Font];
  }
}
```

## Troubleshooting

### Port 5173 Already in Use

```bash
# Use a different port
npm run dev -- --port 3000
```

### Module not found error

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### PDF not generating

1. Check browser console for errors
2. Verify all required line items are filled
3. Try in a different browser

### Data not persisting

- Check browser's storage settings
- Make sure private/incognito mode is off
- Check localStorage in DevTools (F12 → Application → Local Storage)

### Styling issues

```bash
# Rebuild Tailwind CSS
npm run dev -- --force
```

## Development Workflow

### Project Structure Reference

```
src/
├── components/          # Reusable UI components
│   ├── Dashboard.jsx    # Shows overview & recent docs
│   ├── DocumentForm.jsx # Main form for creating/editing
│   ├── PDFPreview.jsx   # Preview modal
│   ├── Settings.jsx     # Business settings
│   ├── Navigation.jsx   # Sidebar
│   └── LineItemTable.jsx # Dynamic line items
├── hooks/              # Custom React hooks for state management
│   ├── useDocumentForm.js # Form state & calculations
│   ├── useStorage.js    # Data persistence
│   └── usePDF.js        # PDF generation
├── utils/              # Helper functions
│   ├── storage.js       # localStorage wrapper
│   ├── calculations.js  # Math operations
│   ├── dateFormatters.js # Date utilities
│   ├── validators.js    # Input validation
│   └── pdfGenerator.js  # PDF HTML generation
├── App.jsx             # Main app with routing
├── index.jsx           # React entry point
└── index.css           # Global styles
```

### Making Changes

1. **Add a new feature:**
   - Create component in `src/components/`
   - Add logic in `src/utils/` or `src/hooks/`
   - Import and use in App.jsx

2. **Modify PDF layout:**
   - Edit `createDocumentHTML()` in `src/utils/pdfGenerator.js`
   - Adjust HTML structure and inline styles

3. **Add new settings:**
   - Add field to `defaultSettings` in `src/utils/storage.js`
   - Add input in `src/components/Settings.jsx`
   - Update component that uses it

## Data Export & Backup

### Export All Data

Paste in browser console (F12):
```javascript
const data = {
  quotations: JSON.parse(localStorage.getItem('qntnmaker_quotations')),
  invoices: JSON.parse(localStorage.getItem('qntnmaker_invoices')),
  settings: JSON.parse(localStorage.getItem('qntnmaker_settings')),
  clients: JSON.parse(localStorage.getItem('qntnmaker_clients')),
};
console.save(data, 'qntnmaker-backup.json');
```

### Import from Backup

```javascript
const data = /* your backup JSON */;
localStorage.setItem('qntnmaker_quotations', JSON.stringify(data.quotations));
localStorage.setItem('qntnmaker_invoices', JSON.stringify(data.invoices));
localStorage.setItem('qntnmaker_settings', JSON.stringify(data.settings));
localStorage.setItem('qntnmaker_clients', JSON.stringify(data.clients));
```

### Clear All Data

Paste in console:
```javascript
localStorage.removeItem('qntnmaker_quotations');
localStorage.removeItem('qntnmaker_invoices');
localStorage.removeItem('qntnmaker_settings');
localStorage.removeItem('qntnmaker_clients');
```

## Production Deployment

### Build for Production

```bash
npm run build
```

Creates `dist/` folder with optimized files.

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Update package.json scripts
# "deploy": "npm run build && gh-pages -d dist"

npm run deploy
```

## Performance Optimization

### Current Bundle Size
- Production build: ~250KB (gzipped)
- All assets optimized

### Optimization Tips

1. **Lazy load components** (for large projects):
   ```javascript
   const Dashboard = lazy(() => import('./components/Dashboard'));
   ```

2. **Reduce PDF quality if needed**:
   - Edit `pdfGenerator.js` → `html2canvas: { scale: 1 }`

3. **Optimize images**:
   - Use WebP format for logos
   - Compress before upload

## API Integration Examples

### Supabase Example

```javascript
// In hooks/useStorage.js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(URL, KEY);

export const useStorage = (documentType) => {
  const save = async (document) => {
    const { data, error } = await supabase
      .from(documentType === 'quotation' ? 'quotations' : 'invoices')
      .insert([document]);
    if (error) throw error;
    return data[0];
  };
  // ... rest of hook
};
```

### Firebase Example

```javascript
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, push, set } from 'firebase/database';

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const save = async (document) => {
  const docRef = push(ref(db, 'quotations'));
  await set(docRef, document);
  return document;
};
```

## Common Tasks

### Change Currency Symbol

Edit `src/utils/calculations.js`:
```javascript
export const formatCurrency = (amount, currency = 'EUR') => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency,
  }).format(amount);
};
```

### Modify Document Number Format

Edit `src/components/DocumentForm.jsx`:
```javascript
const num = `${prefix}-${timestamp}-${randomId}`; // Customize here
```

### Add Payment Methods Dropdown

Edit `src/components/DocumentForm.jsx`:
```javascript
<select>
  <option>Bank Transfer</option>
  <option>Credit Card</option>
  <option>PayPal</option>
  <option>Cash</option>
</select>
```

## Debugging Tips

### Enable Debug Logs

Add this in `src/App.jsx`:
```javascript
useEffect(() => {
  console.log('Quotations:', storage.quotations.getAll());
  console.log('Invoices:', storage.invoices.getAll());
  console.log('Settings:', storage.settings.get());
}, []);
```

### Browser DevTools

- **F12** → Open Developer Tools
- **Application** → View localStorage data
- **Console** → Check for errors
- **Network** → Monitor requests

## Getting Help

1. **Error Messages:** Read them carefully, they're helpful!
2. **Browser Console:** Check for JavaScript errors (F12)
3. **Documentation:** Check README.md and inline comments
4. **Stack Overflow:** Search your error message

## Next Steps

1. ✅ Install and run the app
2. ✅ Configure business settings
3. ✅ Create your first quotation
4. ✅ Download a PDF
5. ✅ Customize colors/branding
6. ✅ Deploy to production
7. ✅ Set up backend database (optional)

---

Happy invoicing! 🎉
