# QNTNmaker - Professional Quotation & Invoice Management

A modern, fully-responsive web application for creating, managing, and exporting professional quotations and invoices. Built with React, Vite, and Tailwind CSS.

## ✨ Features

### Dashboard
- Quick overview of all quotations and invoices
- Real-time statistics (total amount, paid invoices, pending quotations)
- Recent documents list with quick actions
- One-click access to create new documents

### Quotation Creator
- Client information management
- Dynamic line items with automatic calculations
- Automatic calculation of subtotal, tax, and grand total
- Discount support
- Payment terms selection
- Document status tracking
- Convert quotation to invoice with one click

### Invoice Creator
- All quotation features plus:
- Invoice-specific payment tracking
- Payment status management
- Support for "Paid" status marking

### PDF Generation & Preview
- Beautiful, professional PDF export
- Side-by-side or modal preview before saving
- Print-ready formatting
- One-click PDF download
- Mobile-responsive layout

### Settings Management
- Store business details (name, address, phone, email)
- Tax ID/VAT configuration
- Business logo upload
- Currency selection
- Document numbering customization
- Auto-populate new documents with business info

### Local Storage
- Persistent data storage using browser localStorage
- No backend required for initial setup
- Structured data schema for easy migration to backend
- Support for Supabase, Firebase, or Node/Express integration

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
cd qntnmaker
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
qntnmaker/
├── src/
│   ├── components/           # React components
│   │   ├── Dashboard.jsx     # Main dashboard
│   │   ├── DocumentForm.jsx  # Quotation/Invoice form
│   │   ├── PDFPreview.jsx    # PDF preview modal
│   │   ├── Settings.jsx      # Settings page
│   │   ├── Navigation.jsx    # Sidebar navigation
│   │   └── LineItemTable.jsx # Line items table
│   ├── hooks/                # Custom React hooks
│   │   ├── useDocumentForm.js
│   │   ├── useStorage.js
│   │   └── usePDF.js
│   ├── utils/                # Utility functions
│   │   ├── storage.js        # LocalStorage management
│   │   ├── calculations.js   # Math & currency formatting
│   │   ├── dateFormatters.js # Date utilities
│   │   ├── validators.js     # Form validation
│   │   └── pdfGenerator.js   # PDF creation
│   ├── App.jsx               # Main app component
│   ├── index.jsx             # React entry point
│   └── index.css             # Global styles
├── public/                   # Static files
├── index.html                # HTML template
├── package.json              # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
└── postcss.config.js        # PostCSS configuration
```

## 💾 Data Storage Schema

### localStorage Collections:

**quotations** - Array of quotation objects
```javascript
{
  id: "uuid",
  type: "quotation",
  status: "draft|sent|accepted|rejected",
  number: "QT-2024-001",
  date: "2024-01-15",
  dueDate: "2024-02-15",
  client: { name, email, phone, address },
  lineItems: [{ description, quantity, unitPrice, taxRate, total }],
  subtotal: 1000,
  tax: 100,
  discount: 0,
  total: 1100,
  notes: "Payment terms...",
  paymentTerms: "Net 30",
  createdAt: "2024-01-15T10:30:00Z",
  updatedAt: "2024-01-15T10:30:00Z"
}
```

**invoices** - Array of invoice objects (same as quotations with type: "invoice")

**settings** - Business information
```javascript
{
  businessName: "Your Company",
  businessEmail: "info@company.com",
  businessPhone: "+1 (555) 123-4567",
  businessAddress: "123 Main St, City, State ZIP",
  taxId: "TAX123456",
  logo: "base64-image-data",
  currency: "USD",
  invoicePrefix: "INV",
  quotationPrefix: "QT"
}
```

**clients** - Saved client list (optional)

## 🎨 Design Features

- **Clean, Professional UI** - Inspired by modern SaaS platforms
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Tailwind CSS** - Utility-first styling with customizable theme
- **Color Palette** - Indigo primary, slate grays, green success, red danger
- **Icons** - Lucide React for beautiful, consistent icons
- **Animations** - Smooth transitions and fade-in effects
- **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation

## 🔌 Integrations & Plugins

### PDF Generation
- **html2pdf.js** - Client-side PDF generation
- No server required for PDF export
- High-quality output for print

### Date Handling
- **date-fns** - Modern date utility library
- Timezone support
- Flexible date formatting

### Unique IDs
- **uuid** - Universal unique identifiers
- Ensures unique document IDs

## 🔄 Backend Migration Guide

To migrate from localStorage to a backend database:

1. **Supabase Integration**
   - Replace `storage.quotations.getAll()` with Supabase query
   - Update `save()` methods to call Supabase insert/update
   - Modify `useStorage` hook to fetch from API

2. **Firebase Integration**
   - Use Firebase Realtime Database or Firestore
   - Implement real-time sync with `useEffect`
   - Handle authentication

3. **Node/Express Backend**
   - Create REST API endpoints
   - Replace localStorage calls with fetch/axios requests
   - Add authentication and authorization

Example hook replacement:
```javascript
// Before (localStorage)
const data = storage.quotations.getAll();

// After (Supabase)
const { data, error } = await supabase
  .from('quotations')
  .select('*');
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🛠️ Technology Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **CSS Framework:** Tailwind CSS 3
- **Icons:** Lucide React
- **Date Utility:** date-fns
- **PDF Generation:** html2pdf.js
- **Storage:** Browser localStorage

## 🎯 Roadmap

### Upcoming Features
- [ ] Multi-currency support
- [ ] Email sending (quotations/invoices)
- [ ] Client database management
- [ ] Payment gateway integration
- [ ] Expense tracking
- [ ] Tax calculation helpers
- [ ] Custom branding options
- [ ] Recurring invoices
- [ ] Dark mode
- [ ] Mobile app (React Native)

## 📝 License

This project is open-source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [date-fns Documentation](https://date-fns.org/docs/Getting-Started)

## ⚠️ Important Notes

1. **Data Backup:** localStorage has storage limits (~5-10MB). For production, use a proper backend.
2. **Security:** Don't store sensitive data in localStorage. Implement proper authentication for production.
3. **Browser Privacy:** If users clear browser cache/storage, documents will be lost.
4. **Multiple Devices:** localStorage is device-specific. For multi-device sync, use a backend database.

---

Built with ❤️ using React and Tailwind CSS

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for instructions on deploying to Vercel.

### Quick Deploy

1. Create repository on GitHub
2. Push code: `git push -u origin main`
3. Go to [Vercel](https://vercel.com) and import the repository
4. Deploy!

For detailed instructions, see DEPLOYMENT.md
