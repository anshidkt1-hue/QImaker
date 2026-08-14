# 🚀 QNTNmaker - START HERE

Welcome to QNTNmaker! This document will get you started in 5 minutes.

## ⚡ Quick Start (Copy & Paste)

```bash
cd qntnmaker
npm install
npm run dev
```

Open http://localhost:5173 in your browser. That's it! ✅

## 📖 Documentation Guide

Choose what you need:

### 🟢 I want to get started NOW
→ Read: **[QUICKSTART.md](QUICKSTART.md)** (5 min read)

### 🟢 I want detailed setup instructions
→ Read: **[SETUP.md](SETUP.md)** (15 min read)

### 🟢 I want to understand the entire project
→ Read: **[README.md](README.md)** (20 min read)

### 🟢 I want to see the code structure
→ Read: **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** (10 min read)

### 🟢 I want a complete file listing
→ Read: **[FILE_MANIFEST.md](FILE_MANIFEST.md)** (10 min read)

## 🎯 What This App Does

**QNTNmaker** is a professional quotation and invoice management system that lets you:

✅ Create beautiful quotations & invoices
✅ Auto-calculate totals, taxes, discounts
✅ Export as print-ready PDFs
✅ Track document status
✅ Convert quotations to invoices with one click
✅ Store everything in your browser (no server needed)

## 🏗️ Architecture at a Glance

```
┌─────────────────────────────────────┐
│     React Components (UI)           │  ← What users see
├─────────────────────────────────────┤
│  Custom Hooks (State & Logic)       │  ← How components work
├─────────────────────────────────────┤
│  Utilities (Calculations, PDF)      │  ← Business logic
├─────────────────────────────────────┤
│  localStorage (Browser Storage)     │  ← Where data lives
└─────────────────────────────────────┘
```

## 📁 Key Files You'll Use

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main application file, handles routing |
| `src/components/DocumentForm.jsx` | Create/edit quotations & invoices |
| `src/components/Dashboard.jsx` | Overview & recent documents |
| `src/utils/storage.js` | Save & load data |
| `src/utils/pdfGenerator.js` | Create PDF files |
| `tailwind.config.js` | Customize colors & design |

## 🎨 Customization Quick Links

### Change App Colors
Edit `tailwind.config.js` (line 8-12)

### Change PDF Layout
Edit `src/utils/pdfGenerator.js` (line 15-160)

### Add More Settings Fields
Edit `src/utils/storage.js` + `src/components/Settings.jsx`

### Customize Text/Labels
Use browser's Find & Replace (Ctrl+H in VS Code)

## 🆘 If Something Goes Wrong

### "npm: command not found"
→ Install Node.js from https://nodejs.org/

### "Port 5173 in use"
```bash
npm run dev -- --port 3000
```

### "Module not found"
```bash
rm -rf node_modules
npm install
```

### "PDF not generating"
1. Check browser console (F12 → Console)
2. Ensure all line items are filled
3. Try a different browser

### "Data disappeared"
→ It's in localStorage (browser storage)
→ Clearing cache deletes it
→ See "Backup Your Data" section in SETUP.md

## ✨ Features Overview

### Dashboard
- See statistics at a glance
- View recent quotations & invoices
- Quick edit/delete actions

### Quotation Creator
- Client information (name, email, address)
- Line items with auto-calculation
- Discount support
- Payment terms selection
- Convert to invoice with one click

### Invoice Creator
- Same as quotations
- Track payment status
- Mark as "Paid" when done

### PDF Export
- Professional formatting
- Includes your business logo
- Print-ready
- Mobile-responsive

### Settings
- Store business information
- Upload logo
- Customize currency
- Set document number prefixes

## 🔄 Data Flow

```
User fills Form
       ↓
useDocumentForm Hook (State)
       ↓
Calculations (totals, tax)
       ↓
User clicks "Save"
       ↓
localStorage.js saves to browser
       ↓
Next time: Data loads from storage
```

## 💾 Local Storage Keys

Your data is stored under these keys:
- `qntnmaker_quotations` - All quotations
- `qntnmaker_invoices` - All invoices
- `qntnmaker_settings` - Business info
- `qntnmaker_clients` - Saved clients (optional)

Access in browser DevTools: F12 → Application → Local Storage

## 🚀 Deployment When Ready

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages
```bash
npm run build
# Push dist folder to gh-pages branch
```

## 📊 Project Statistics

- **Total Files:** 27
- **Lines of Code:** ~3,800
- **Dependencies:** 6 production + 5 dev
- **Bundle Size:** ~250KB (gzipped)
- **Components:** 6
- **Utilities:** 5
- **Custom Hooks:** 3

## 🎯 Common Tasks

| Task | How |
|------|-----|
| Create quotation | Sidebar → "New Quotation" |
| Edit document | Click edit icon in dashboard |
| Delete document | Click trash icon in dashboard |
| Download PDF | Click "Download PDF" in form |
| Preview PDF | Click "Show Preview" in form |
| Configure business | Sidebar → "Settings" |
| Change colors | Edit `tailwind.config.js` |
| Add new field | Modify storage.js + Settings.jsx |

## 🔗 Next Steps

### First Time Users
1. ✅ Run `npm install && npm run dev`
2. ✅ Configure settings (business info)
3. ✅ Create your first quotation
4. ✅ Download a PDF
5. ✅ Explore other features

### Developers
1. ✅ Read through `src/App.jsx`
2. ✅ Explore components in `src/components/`
3. ✅ Check utilities in `src/utils/`
4. ✅ Review styles in `src/index.css`
5. ✅ Customize as needed

### For Production
1. ✅ Test all features thoroughly
2. ✅ Customize colors & branding
3. ✅ Configure business settings
4. ✅ Run `npm run build`
5. ✅ Deploy to hosting service

## 💡 Pro Tips

- **Keyboard Navigation:** Tab through fields easily
- **Line Items:** Press Tab in last row to add new item automatically
- **PDF Preview:** Check preview before saving/sending
- **Document Status:** Change status to "Sent" before emailing
- **Templates:** Re-use previous quotations as templates (edit & save)

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

## 🆘 Getting Help

1. **Check the error message** - Usually very helpful
2. **Browser console** - F12 → Console tab
3. **Read SETUP.md** - Common issues & solutions
4. **Search Google** - "[error message] react"
5. **Check code comments** - Most files have explanations

## ✅ Before Going Live

- [ ] Test creating a quotation
- [ ] Test creating an invoice
- [ ] Test PDF download
- [ ] Test editing documents
- [ ] Test deleting documents
- [ ] Configure business settings
- [ ] Upload your business logo
- [ ] Change colors to match brand
- [ ] Test on mobile device
- [ ] Test on different browsers

## 📱 Mobile Testing

Test on mobile by:
```bash
# Get your IP
ipconfig getifaddr en0  # macOS
ipconfig  # Windows

# Then visit: http://<YOUR-IP>:5173
```

## 🔐 Security Notes

- ✅ No data sent to external servers (localStorage only)
- ✅ Safe for local/business use
- ✅ All calculations done client-side
- ✅ PDFs generated in browser
- ⚠️ For multi-user: Set up backend database

## 📞 Support

| Issue | Solution |
|-------|----------|
| Data lost | Backup to JSON regularly |
| Slow PDF | Try reducing image size |
| Storage full | Clear old documents |
| Multiple devices | Use backend database (see SETUP.md) |

## 🎉 You're All Set!

Your QNTNmaker app is ready to use. Start by:

```bash
npm run dev
```

Then visit http://localhost:5173 and create your first quotation!

---

## 📚 Full Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute quick start
- **[SETUP.md](SETUP.md)** - Detailed setup guide
- **[README.md](README.md)** - Complete feature overview
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Code organization
- **[FILE_MANIFEST.md](FILE_MANIFEST.md)** - All files explained

---

**Built with ❤️ for professionals who value beautiful, functional tools.**

Happy invoicing! 🚀
