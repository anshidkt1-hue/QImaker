# QNTNmaker - Quick Start (5 Minutes)

## 1️⃣ Install & Run

```bash
# Navigate to project folder
cd qntnmaker

# Install dependencies
npm install

# Start the app
npm run dev
```

Open http://localhost:5173/ in your browser. ✅

## 2️⃣ Configure Settings (1 minute)

1. Click **Settings** in sidebar
2. Enter your business details:
   - Business Name
   - Email
   - Phone
   - Address
3. (Optional) Upload your business logo
4. Click **Save Settings**

## 3️⃣ Create Your First Quotation (2 minutes)

1. Click **New Quotation**
2. Enter client name and email
3. Click **Add Line Item** and fill in:
   - Description: "Web Design Service"
   - Quantity: 1
   - Unit Price: 1000
   - Tax %: 10
4. Click **Show Preview** to see the PDF
5. Click **Download PDF** to save as PDF
6. Click **Save Quotation** to store in app

## 4️⃣ Next: Convert to Invoice

1. On the quotation you just created, click **Edit**
2. Click **Convert to Invoice** button
3. The invoice is now saved with auto-generated invoice number
4. Change status to "Sent" or "Paid" as needed
5. Download PDF

## 🎯 You're Ready!

Now you can:
- ✅ Create unlimited quotations & invoices
- ✅ Customize client details
- ✅ Add/edit line items dynamically
- ✅ Export professional PDFs
- ✅ Track document status
- ✅ View dashboard statistics

## 💡 Pro Tips

### Keyboard Shortcuts
- Tab: Move to next field
- Enter: Add line item (in form)
- Ctrl+S: Would save (setup as needed)

### Quick Actions
- Click document name to edit
- Click trash icon to delete
- Click preview to see PDF before saving

### Document Status Flow
```
Quotation: draft → sent → accepted/rejected
Invoice: draft → sent → paid
```

## 📱 Features at a Glance

| Feature | How to Use |
|---------|-----------|
| **Dashboard** | Default view, shows all documents & stats |
| **Create Quotation** | Sidebar → "New Quotation" |
| **Create Invoice** | Sidebar → "New Invoice" |
| **Edit Document** | Click edit icon in dashboard table |
| **Delete Document** | Click trash icon in dashboard table |
| **Export PDF** | Click "Download PDF" in document form |
| **Preview PDF** | Click "Show Preview" in document form |
| **Convert Quotation** | Click "Convert to Invoice" button |
| **Settings** | Sidebar → "Settings" |

## 🔧 Troubleshooting

**"Port 5173 already in use"**
```bash
npm run dev -- --port 3000
```

**"Module not found"**
```bash
rm -rf node_modules
npm install
```

**"PDF not generating"**
- Make sure all line items are filled
- Check browser console (F12) for errors

**"Data disappeared"**
- Check if you cleared browser cache
- Data is stored in browser localStorage
- Enable storage in privacy settings

## 📚 Full Documentation

- **README.md** - Complete feature overview
- **SETUP.md** - Detailed setup & configuration
- **PROJECT_STRUCTURE.md** - Code organization

## 🚀 Production Deployment

When ready to deploy:

```bash
# Build for production
npm run build

# Deploy to Vercel (easiest)
vercel

# Or Netlify
netlify deploy --prod --dir=dist
```

## 🎨 Customization Quick Links

| Want to... | Edit this file |
|-----------|----------|
| Change colors | `tailwind.config.js` |
| Modify PDF layout | `src/utils/pdfGenerator.js` |
| Add new settings | `src/utils/storage.js` + `src/components/Settings.jsx` |
| Change business info | → Settings page in app |
| Adjust currency format | `src/utils/calculations.js` |

## 💾 Backup Your Data

Paste in browser console (F12):
```javascript
copy(JSON.stringify({
  quotations: JSON.parse(localStorage.getItem('qntnmaker_quotations')),
  invoices: JSON.parse(localStorage.getItem('qntnmaker_invoices')),
  settings: JSON.parse(localStorage.getItem('qntnmaker_settings'))
}))
```
Then save the clipboard content to a text file.

## ❓ Need Help?

1. Check error in browser console (F12 → Console tab)
2. Review SETUP.md for detailed guides
3. Check README.md for feature documentation
4. Verify all dependencies installed: `npm list`

---

**Ready?** → `npm run dev` and start creating! 🎉
