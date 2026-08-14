import storage from './storage';

// Calculate fiscal year (April to March in India)
const getFiscalYear = (date = new Date()) => {
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-11, where 0 is January

  // If before April (month < 3), fiscal year started last year
  if (month < 3) {
    return `${year - 1}-${year % 100}`;
  }
  // April onwards, fiscal year is current year to next year
  return `${year}-${(year + 1) % 100}`;
};

// Generate next document number in format YYYY-YY/MM (e.g., 2026-27/01)
export const generateDocumentNumber = () => {
  const currentFiscalYear = getFiscalYear();

  // Get all quotations and invoices
  const quotations = storage.quotations.getAll();
  const invoices = storage.invoices.getAll();
  const allDocuments = [...quotations, ...invoices];

  // Filter documents for current fiscal year
  const currentYearDocs = allDocuments.filter(doc => {
    if (!doc.number) return false;
    // Check if document number starts with current fiscal year
    return doc.number.startsWith(currentFiscalYear);
  });

  // Get next sequence number
  let nextSequence = 1;
  if (currentYearDocs.length > 0) {
    // Extract sequence numbers from existing documents
    const sequences = currentYearDocs
      .map(doc => {
        const parts = doc.number.split('/');
        return parseInt(parts[1] || 0);
      })
      .filter(num => !isNaN(num));

    if (sequences.length > 0) {
      nextSequence = Math.max(...sequences) + 1;
    }
  }

  // Format: YYYY-YY/MM
  return `${currentFiscalYear}/${nextSequence.toString().padStart(2, '0')}`;
};
