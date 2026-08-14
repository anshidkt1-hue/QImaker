export const calculateLineItemTotal = (quantity, unitPrice, taxRate = 0) => {
  const subtotal = quantity * unitPrice;
  const tax = (subtotal * taxRate) / 100;
  return {
    subtotal,
    tax,
    total: subtotal + tax,
  };
};

export const calculateDocumentTotals = (lineItems, discountAmount = 0) => {
  let subtotal = 0;
  let totalTax = 0;

  lineItems.forEach(item => {
    subtotal += item.quantity * item.unitPrice;
    totalTax += (item.quantity * item.unitPrice * item.taxRate) / 100;
  });

  const afterDiscount = subtotal - discountAmount;
  const total = afterDiscount + totalTax;

  return {
    subtotal,
    tax: totalTax,
    discount: discountAmount,
    total: Math.max(0, total),
  };
};

export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatPercentage = (value) => {
  return `${Number(value).toFixed(2)}%`;
};
