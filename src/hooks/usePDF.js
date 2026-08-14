import { useState, useCallback } from 'react';
import { generatePDFDocument, generatePDFPreview } from '../utils/pdfGenerator';

export const usePDF = () => {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generate = useCallback(async (document, settings, documentType = 'quotation') => {
    try {
      setGenerating(true);
      setError(null);
      await generatePDFDocument(document, settings, documentType);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setGenerating(false);
    }
  }, []);

  const preview = useCallback((document, settings, documentType = 'quotation') => {
    try {
      return generatePDFPreview(document, settings, documentType);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  return {
    generating,
    error,
    generate,
    preview,
  };
};
