import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { calculateDocumentTotals } from '../utils/calculations';
import { toISOString } from '../utils/dateFormatters';

const createNewDocument = (type, settings) => ({
  id: uuidv4(),
  type,
  status: 'draft',
  number: '',
  date: toISOString(new Date()),
  dueDate: null,
  client: {
    name: '',
    email: '',
    phone: '',
    address: '',
    gstNumber: '',
  },
  lineItems: [],
  subtotal: 0,
  tax: 0,
  discount: 0,
  total: 0,
  notes: '',
  paymentTerms: 'Net 30',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

const createNewLineItem = () => ({
  id: uuidv4(),
  description: '',
  quantity: 1,
  unitPrice: 0,
  taxRate: 0,
  total: 0,
});

export const useDocumentForm = (type, initialDocument = null, settings = {}) => {
  const [document, setDocument] = useState(initialDocument || createNewDocument(type, settings));
  const [errors, setErrors] = useState({});

  const updateClientField = useCallback((field, value) => {
    setDocument(prev => ({
      ...prev,
      client: { ...prev.client, [field]: value },
      updatedAt: new Date().toISOString(),
    }));
    if (errors.client?.[field]) {
      setErrors(prev => ({
        ...prev,
        client: { ...prev.client, [field]: undefined },
      }));
    }
  }, [errors]);

  const updateDocumentField = useCallback((field, value) => {
    setDocument(prev => ({
      ...prev,
      [field]: value,
      updatedAt: new Date().toISOString(),
    }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const addLineItem = useCallback(() => {
    setDocument(prev => ({
      ...prev,
      lineItems: [...prev.lineItems, createNewLineItem()],
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateLineItem = useCallback((index, updates) => {
    setDocument(prev => {
      const newLineItems = [...prev.lineItems];
      newLineItems[index] = { ...newLineItems[index], ...updates };
      const totals = calculateDocumentTotals(newLineItems, prev.discount);
      return {
        ...prev,
        lineItems: newLineItems,
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const removeLineItem = useCallback((index) => {
    setDocument(prev => {
      const newLineItems = prev.lineItems.filter((_, i) => i !== index);
      const totals = calculateDocumentTotals(newLineItems, prev.discount);
      return {
        ...prev,
        lineItems: newLineItems,
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const setDiscount = useCallback((discountAmount) => {
    setDocument(prev => {
      const totals = calculateDocumentTotals(prev.lineItems, discountAmount);
      return {
        ...prev,
        discount: discountAmount,
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const reset = useCallback(() => {
    setDocument(createNewDocument(type, settings));
    setErrors({});
  }, [type, settings]);

  return {
    document,
    errors,
    updateClientField,
    updateDocumentField,
    addLineItem,
    updateLineItem,
    removeLineItem,
    setDiscount,
    reset,
    setDocument,
    setErrors,
  };
};
