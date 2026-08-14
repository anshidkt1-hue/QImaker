# QNTNmaker - Project Structure

## Directory Layout

```
qntnmaker/
├── public/
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── DocumentForm.jsx
│   │   ├── PDFPreview.jsx
│   │   ├── Settings.jsx
│   │   ├── Navigation.jsx
│   │   └── LineItemTable.jsx
│   ├── pages/
│   │   ├── QuotationPage.jsx
│   │   ├── InvoicePage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── DashboardPage.jsx
│   ├── utils/
│   │   ├── storage.js
│   │   ├── calculations.js
│   │   ├── pdfGenerator.js
│   │   ├── dateFormatters.js
│   │   └── validators.js
│   ├── hooks/
│   │   ├── useDocumentForm.js
│   │   ├── useStorage.js
│   │   └── usePDF.js
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Database Schema (Local Storage)

### Collections:

1. **quotations** - Array of quotation objects
2. **invoices** - Array of invoice objects
3. **settings** - Single settings object
4. **clients** - Array of saved clients (optional for quick select)

### Document Structure:

```javascript
{
  id: "uuid",
  type: "quotation" | "invoice",
  status: "draft" | "sent" | "accepted" | "rejected" | "paid",
  number: "QT-2024-001",
  date: "2024-01-15",
  dueDate: "2024-02-15",
  client: {
    name: "Client Name",
    email: "client@email.com",
    phone: "123-456-7890",
    address: "123 Main St, City, State, ZIP"
  },
  lineItems: [
    {
      id: "uuid",
      description: "Service description",
      quantity: 1,
      unitPrice: 1000,
      taxRate: 10,
      total: 1100
    }
  ],
  subtotal: 1000,
  tax: 100,
  discount: 0,
  total: 1100,
  notes: "Payment terms and notes",
  paymentTerms: "Net 30",
  conversions: {
    quotationId: "uuid", // if this is an invoice converted from quotation
    convertedDate: "2024-01-20"
  },
  createdAt: "2024-01-15T10:30:00Z",
  updatedAt: "2024-01-15T10:30:00Z"
}
```
