export const validators = {
  email: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  phone: (phone) => {
    return phone.trim().length >= 10;
  },

  requiredString: (value) => {
    return typeof value === 'string' && value.trim().length > 0;
  },

  positiveNumber: (value) => {
    const num = Number(value);
    return !isNaN(num) && num > 0;
  },

  nonNegativeNumber: (value) => {
    const num = Number(value);
    return !isNaN(num) && num >= 0;
  },

  lineItem: (item) => {
    return (
      validators.requiredString(item.description) &&
      validators.positiveNumber(item.quantity) &&
      validators.positiveNumber(item.unitPrice) &&
      validators.nonNegativeNumber(item.taxRate)
    );
  },

  document: (doc) => {
    if (!validators.requiredString(doc.client.name)) return false;
    if (!validators.email(doc.client.email)) return false;
    if (doc.lineItems.length === 0) return false;
    return doc.lineItems.every(item => validators.lineItem(item));
  },
};

export default validators;
