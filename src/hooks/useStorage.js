import { useState, useCallback, useEffect } from 'react';
import storage from '../utils/storage';

export const useStorage = (documentType) => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadDocuments = useCallback(() => {
    try {
      setLoading(true);
      const data = documentType === 'quotation'
        ? storage.quotations.getAll()
        : storage.invoices.getAll();
      setDocuments(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [documentType]);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const save = useCallback((document) => {
    try {
      const saved = documentType === 'quotation'
        ? storage.quotations.save(document)
        : storage.invoices.save(document);
      loadDocuments();
      return saved;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [documentType, loadDocuments]);

  const delete_ = useCallback((id) => {
    try {
      if (documentType === 'quotation') {
        storage.quotations.delete(id);
      } else {
        storage.invoices.delete(id);
      }
      loadDocuments();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [documentType, loadDocuments]);

  const get = useCallback((id) => {
    return documentType === 'quotation'
      ? storage.quotations.get(id)
      : storage.invoices.get(id);
  }, [documentType]);

  return {
    documents,
    loading,
    error,
    save,
    delete: delete_,
    get,
    reload: loadDocuments,
  };
};
