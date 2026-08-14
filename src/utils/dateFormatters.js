import { format, addDays, parseISO } from 'date-fns';

export const formatDate = (date, pattern = 'MMM dd, yyyy') => {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, pattern);
};

export const formatDateTime = (date) => {
  return formatDate(date, 'MMM dd, yyyy HH:mm');
};

export const getPaymentDueDate = (issueDate, paymentTerms = 'Net 30') => {
  const date = typeof issueDate === 'string' ? parseISO(issueDate) : issueDate;

  const termMap = {
    'Due on Receipt': date,
    'Net 15': addDays(date, 15),
    'Net 30': addDays(date, 30),
    'Net 45': addDays(date, 45),
    'Net 60': addDays(date, 60),
    'Net 90': addDays(date, 90),
  };

  return termMap[paymentTerms] || addDays(date, 30);
};

export const toISOString = (date) => {
  if (!date) return new Date().toISOString();
  if (typeof date === 'string') return date;
  return date.toISOString();
};
