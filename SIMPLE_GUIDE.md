# QNTNmaker - Simple User Guide

## ⚡ Quick Start (2 Minutes)

```bash
npm install
npm run dev
```

Open http://localhost:5173 → You're ready to go! 🚀

---

## 🎯 Create a Quotation (3 Steps)

### Step 1: Click "New Quotation"
- From dashboard sidebar or quick action button

### Step 2: Fill in the Form (Top to Bottom)
1. **Quick Info** (top card)
   - Auto-generated number ✓
   - Set today's date (auto-filled)
   - Optional: Due date
   - Optional: Status (Default: Draft)

2. **Bill To** (client section)
   - Client Name (required)
   - Client Email (required)
   - Phone (optional)
   - Address (optional)

3. **Items** (main table)
   - Description: What you're selling
   - Qty: Quantity
   - Rate: Price per unit
   - Tax%: Tax percentage
   - Amount: Auto-calculated
   - **Click "+ Add Item"** for each line item

4. **Discount & Notes** (bottom)
   - Discount amount (optional)
   - Payment terms (Net 30, etc.)
   - Notes/Instructions

### Step 3: Save & Download
- Click **"Download PDF"** to see the final format
- Click **"Save Quotation"** to store in app

**Done!** ✅ Your quotation is created and saved.

---

## 🧾 Create an Invoice (Same Process + 1 More Step)

Same as quotation, but:
1. Click **"New Invoice"** instead
2. Fill the form exactly the same way
3. Change Status to "Sent" or "Paid" if needed
4. Save & Download

---

## 🔄 Convert Quotation to Invoice (1 Click)

1. Open a saved quotation (click edit icon)
2. Click **"→ Convert to Invoice"** button
3. A new invoice with the same items will be created instantly
4. Auto-generated invoice number
5. Ready to download/send

---

## 📋 Understanding the Form

### Required Fields (Must Fill)
- ✓ Client Name
- ✓ Client Email
- ✓ At least 1 line item

### Auto-Calculated Fields (No Entry Needed)
- ✓ Document Number (generated automatically)
- ✓ Item Amount (calculated from Qty × Rate + Tax)
- ✓ Subtotal (sum of all items)
- ✓ Tax Total (sum of all taxes)
- ✓ Grand Total (Subtotal + Tax - Discount)

### Optional Fields (Nice to Have)
- Client Phone
- Client Address
- Due Date
- Discount Amount
- Payment Terms
- Notes/Instructions

---

## 📊 Dashboard Overview

Shows your at-a-glance stats:

| Card | Shows |
|------|-------|
| Total Quotations | How many quotations you've created + total value |
| Pending Quotations | How many are awaiting response |
| Total Invoices | How many invoices created + total value |
| Paid Amount | How much money you've collected |

**Recent Lists** show your last documents with quick edit/delete buttons.

---

## 🖨️ PDF Preview

Before saving/sending:

1. Click **"Preview"** button on the form
2. See exactly how the PDF will look
3. Check all the details
4. Close preview to continue editing
5. Make changes if needed
6. Click **"Download PDF"** to save the file

---

## 📁 Your Saved Documents

### On Dashboard
- See all quotations in left table
- See all invoices in right table
- Click the **edit icon** (pencil) to modify
- Click the **delete icon** (trash) to remove

### Document Info Shown
- Document number
- Client name
- Date created
- Total amount
- Current status (Draft/Sent/Paid/etc)

---

## ⚙️ One-Time Setup (Business Info)

**First time only:**

1. Click **"Settings"** in sidebar
2. Enter your business details:
   - Business Name
   - Email
   - Phone
   - Address
   - Tax ID (optional)
   - Logo upload (optional)

**That's it!** These details will auto-fill on all new documents.

---

## 💡 Pro Tips

### Time Savers
1. **Logo Once** - Upload logo in settings, it appears on every PDF
2. **Copy Previous** - Open an old quotation, change client name and items, save as new
3. **Tab Navigation** - Press Tab to move between fields quickly
4. **Quick Preview** - Click Preview to double-check before downloading

### Common Tasks
- **Send to Client?** → Click "Download PDF" then email it
- **Already Paid?** → Open invoice, change status to "Paid"
- **Made a Mistake?** → Edit the document, make changes, re-download PDF
- **Keep a Copy?** → "Download PDF" saves it to your computer

---

## 🆘 Common Issues & Quick Fixes

| Problem | Solution |
|---------|----------|
| Form won't save | Check that Client Name & Email are filled + at least 1 item added |
| PDF looks wrong | Click Preview first, make changes, try again |
| Settings don't appear on PDF | Refresh page after changing settings |
| Date format wrong | Check your browser's locale settings |
| Forgot payment terms? | Go back, add them, re-download PDF |

---

## 🎯 Workflow Example

**Scenario: Quote for Website Design**

1. **Create Quotation**
   - Client: "ABC Company"
   - Email: "abc@company.com"
   - Item: "Website Design Service"
   - Qty: 1
   - Rate: 5000
   - Tax%: 10
   - Notes: "Includes 3 pages, contact form"
   - **Save & Download PDF**

2. **Send to Client**
   - Email the PDF
   - Client reviews

3. **Client Accepts**
   - Open quotation
   - Click "Convert to Invoice"
   - New invoice created automatically
   - **Download Invoice PDF**

4. **Invoice Sent**
   - Change status to "Sent"
   - Email invoice to client

5. **Payment Received**
   - Open invoice
   - Change status to "Paid"
   - Done! ✅

---

## 📱 Mobile Use

The app works on mobile! Just:

1. Open http://localhost:5173 on your phone
2. All features work the same
3. Tables scroll horizontally if needed
4. PDFs download to your phone

---

## 💾 Backup Your Work

Data is saved in your browser automatically. To backup:

1. Open Developer Tools (F12)
2. Go to Console tab
3. Paste this:
```javascript
copy(JSON.stringify({
  quotations: JSON.parse(localStorage.getItem('qntnmaker_quotations')),
  invoices: JSON.parse(localStorage.getItem('qntnmaker_invoices')),
  settings: JSON.parse(localStorage.getItem('qntnmaker_settings'))
}))
```
4. Save clipboard to a file

---

## 🎨 Customize Design

Your PDFs have a professional green & white design matching your template.

To change colors, edit `tailwind.config.js` (requires technical knowledge) or just use it as-is - it's already professional!

---

## 🚀 That's It!

You now know how to:
- ✅ Create quotations
- ✅ Create invoices  
- ✅ Download PDFs
- ✅ Convert quotations to invoices
- ✅ Track your documents
- ✅ Manage settings

**Go create your first quotation!** 🎉

---

## 📞 Need Help?

1. **Check the PDF Preview** - Make sure it looks right before sending
2. **Double-check required fields** - Client Name & Email are must-haves
3. **Verify your math** - The app calculates automatically, but check the preview
4. **Contact support** - Check the detailed README.md for more info

---

**Happy invoicing!** 📄✨

*Simple. Fast. Professional.*
