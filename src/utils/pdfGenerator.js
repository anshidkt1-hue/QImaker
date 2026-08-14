import html2pdf from 'html2pdf.js';
import { formatDate } from './dateFormatters';
import { formatCurrency } from './calculations';

const convertNumberToWords = (num) => {
  const ones = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE'];
  const teens = ['TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN'];
  const tens = ['', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY', 'SIXTY', 'SEVENTY', 'EIGHTY', 'NINETY'];
  const scales = ['', 'THOUSAND', 'LAKH', 'CRORE'];

  if (num === 0) return 'ZERO';

  let result = '';
  let scaleIndex = 0;

  while (num > 0) {
    let groupValue;

    if (scaleIndex === 0) {
      groupValue = num % 1000;
      num = Math.floor(num / 1000);
    } else {
      groupValue = num % 100;
      num = Math.floor(num / 100);
    }

    if (groupValue !== 0) {
      let groupWords = '';

      if (scaleIndex === 0) {
        // Ones, tens, hundreds
        const hundreds = Math.floor(groupValue / 100);
        const remainder = groupValue % 100;

        if (hundreds > 0) {
          groupWords = ones[hundreds] + ' HUNDRED';
        }

        if (remainder >= 10 && remainder < 20) {
          groupWords += (groupWords ? ' ' : '') + teens[remainder - 10];
        } else {
          const tensDigit = Math.floor(remainder / 10);
          const onesDigit = remainder % 10;

          if (tensDigit > 0) {
            groupWords += (groupWords ? ' ' : '') + tens[tensDigit];
          }
          if (onesDigit > 0) {
            groupWords += (groupWords ? ' ' : '') + ones[onesDigit];
          }
        }
      } else {
        // Tens and ones for scales
        if (groupValue >= 10 && groupValue < 20) {
          groupWords = teens[groupValue - 10];
        } else {
          const tensDigit = Math.floor(groupValue / 10);
          const onesDigit = groupValue % 10;

          if (tensDigit > 0) {
            groupWords = tens[tensDigit];
          }
          if (onesDigit > 0) {
            groupWords += (groupWords ? ' ' : '') + ones[onesDigit];
          }
        }
      }

      if (scaleIndex > 0) {
        groupWords += ' ' + scales[scaleIndex];
      }

      result = groupWords + (result ? ' ' + result : '');
    }

    scaleIndex++;
  }

  return result.trim();
};

const convertAmountToWords = (amount) => {
  const roundedAmount = Math.round(amount);
  const words = convertNumberToWords(roundedAmount);
  return words + ' RUPEES ONLY';
};

export const generatePDFDocument = async (document, settings, documentType = 'quotation') => {
  const element = createDocumentHTML(document, settings, documentType);

  const options = {
    margin: 10,
    filename: `${document.number}.pdf`,
    image: { type: 'image/png', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
  };

  return html2pdf().set(options).from(element).save();
};

export const generatePDFPreview = (document, settings, documentType = 'quotation') => {
  return createDocumentHTML(document, settings, documentType);
};

const createDocumentHTML = (docData, settings, documentType) => {
  const container = document.createElement('div');
  const isInvoice = documentType === 'invoice';
  const docTypeLabel = isInvoice ? 'INVOICE' : 'INVOICE PROFORMA';

  // Calculate GST (assuming 18% GST with SGST and CGST split)
  const gstRate = 18;
  const sgstRate = gstRate / 2;
  const cgstRate = gstRate / 2;

  let totalSubtotal = 0;
  let totalSGST = 0;
  let totalCGST = 0;

  docData.lineItems.forEach(item => {
    const itemSubtotal = item.quantity * item.unitPrice;
    const itemTax = (itemSubtotal * sgstRate) / 100;
    totalSubtotal += itemSubtotal;
    totalSGST += itemTax;
    totalCGST += itemTax;
  });

  const grandTotal = totalSubtotal + totalSGST + totalCGST;

  // Calculate round off (rounding to nearest rupee)
  const roundedTotal = Math.round(grandTotal);
  const roundOff = roundedTotal - grandTotal;

  container.innerHTML = `
    <div style="font-family: Arial, sans-serif; background: white; padding: 20px; width: 100%; box-sizing: border-box; color: #333;">

      <!-- Header Section -->
      <div style="text-align: center; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid #000;">
        <div style="font-size: 22px; font-weight: bold; color: #000; margin-bottom: 8px;">${settings.businessName || 'YOUR COMPANY'}</div>
        <div style="font-size: 13px; color: #555; margin-bottom: 10px;">
          ${settings.businessAddress || 'Address'}<br/>
          ${settings.businessPhone ? `Phone: ${settings.businessPhone}` : ''}
        </div>
        <div style="font-weight: bold; font-size: 18px; margin-bottom: 4px;">${isInvoice ? 'TAX INVOICE' : 'INVOICE PROFORMA'}</div>
      </div>

      <!-- GST and State Info -->
      <div style="display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 13px;">
        <div>${settings.taxId ? `GST NO: ${settings.taxId}` : ''}</div>
        <div>STATE: KERALA STATE CODE: 32</div>
      </div>

      <!-- Invoice Details -->
      <div style="margin-bottom: 15px; font-size: 13px;">
        <div style="display: flex; margin-bottom: 3px;">
          <span style="width: 120px;">INVOICE NO</span>
          <span>: ${docData.number}</span>
        </div>
        <div style="display: flex; margin-bottom: 3px;">
          <span style="width: 120px;">DATE</span>
          <span>: ${formatDate(docData.date, 'dd/MM/yyyy')}</span>
        </div>
        <div style="display: flex; margin-bottom: 3px;">
          <span style="width: 120px;">TIME OF ISSUE</span>
          <span>: </span>
        </div>
        <div style="display: flex; margin-bottom: 3px;">
          <span style="width: 120px;">DI. NOTE NO</span>
          <span>: </span>
        </div>
        <div style="display: flex; margin-bottom: 3px;">
          <span style="width: 120px;">VEHICLE NO</span>
          <span>: </span>
        </div>
        <div style="display: flex;">
          <span style="width: 120px;">DESTINATION</span>
          <span>: </span>
        </div>
      </div>

      <!-- Customer Section -->
      <div style="border-top: 1px solid #000; border-bottom: 1px solid #000; padding: 10px 0; margin-bottom: 15px; font-size: 13px;">
        <div style="display: flex; margin-bottom: 3px;">
          <span style="width: 120px;">CUSTOMER</span>
          <span>: ${docData.client.name}</span>
        </div>
        <div style="display: flex; margin-bottom: 3px;">
          <span style="width: 120px;">ADDRESS</span>
          <span>: ${docData.client.address || docData.client.name}</span>
        </div>
        <div style="display: flex;">
          <span style="width: 120px;">GST NO</span>
          <span>: ${docData.client.gstNumber || ''}</span>
        </div>
      </div>

      <!-- Line Items Table -->
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px; font-size: 12px;">
        <thead>
          <tr style="background-color: #f0f0f0; border: 1px solid #000;">
            <th style="border: 1px solid #000; padding: 8px; text-align: center;">SI NO</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: left;">ITEM NAME</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: center;">HSN</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: center;">TAX</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: right;">UNIT PRICE</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: center;">QTY</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: right;">NET AMOUNT</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: right;">SGST</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: right;">CGST</th>
            <th style="border: 1px solid #000; padding: 8px; text-align: right;">TOTAL</th>
          </tr>
        </thead>
        <tbody>
          ${docData.lineItems.map((item, idx) => {
            const itemSubtotal = item.quantity * item.unitPrice;
            const sgst = (itemSubtotal * sgstRate) / 100;
            const cgst = (itemSubtotal * cgstRate) / 100;
            const itemTotal = itemSubtotal + sgst + cgst;

            return `
              <tr style="border: 1px solid #000;">
                <td style="border: 1px solid #000; padding: 6px; text-align: center;">${idx + 1}</td>
                <td style="border: 1px solid #000; padding: 6px;">${item.description}</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: center;">${item.hsn || '-'}</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: center;">${sgstRate.toFixed(0)}%</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: right;">₹${item.unitPrice.toFixed(2)}</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: center;">${item.quantity}</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: right;">₹${itemSubtotal.toFixed(2)}</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: right;">₹${sgst.toFixed(2)}</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: right;">₹${cgst.toFixed(2)}</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: right;">₹${itemTotal.toFixed(2)}</td>
              </tr>
            `;
          }).join('')}
          <tr style="border: 1px solid #000; background-color: #f9fafb; font-weight: bold;">
            <td colspan="6" style="border: 1px solid #000; padding: 8px;">TOTAL:</td>
            <td style="border: 1px solid #000; padding: 8px; text-align: right;">₹${totalSubtotal.toFixed(2)}</td>
            <td style="border: 1px solid #000; padding: 8px; text-align: right;">₹${totalSGST.toFixed(2)}</td>
            <td style="border: 1px solid #000; padding: 8px; text-align: right;">₹${totalCGST.toFixed(2)}</td>
            <td style="border: 1px solid #000; padding: 8px; text-align: right;">₹${grandTotal.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      <!-- Bank Details and Tax Summary -->
      <div style="display: flex; gap: 15px; margin-bottom: 15px;">
        <div style="flex: 1;">
          <div style="border: 1px solid #000; padding: 10px; font-size: 13px;">
            <div style="font-weight: bold; margin-bottom: 8px;">BANK DETAILS</div>
            <div style="display: flex; margin-bottom: 3px;">
              <span style="width: 80px;">NAME</span>
              <span>: ${settings.bankName || 'BANK NAME'}</span>
            </div>
            <div style="display: flex; margin-bottom: 3px;">
              <span style="width: 80px;">A/C NO</span>
              <span>: ${settings.accountNumber || 'ACCOUNT NUMBER'}</span>
            </div>
            <div style="display: flex; margin-bottom: 3px;">
              <span style="width: 80px;">IFSC</span>
              <span>: ${settings.ifscCode || 'IFSC CODE'}</span>
            </div>
            <div style="display: flex;">
              <span style="width: 80px;">BRANCH</span>
              <span>: ${settings.branchName || 'BRANCH NAME'}</span>
            </div>
          </div>
        </div>
        <div style="width: 200px;">
          <div style="border: 1px solid #000; padding: 10px; font-size: 13px;">
            <div style="display: flex; margin-bottom: 3px;">
              <span style="width: 80px;">SGST</span>
              <span>: ₹${totalSGST.toFixed(2)}</span>
            </div>
            <div style="display: flex; margin-bottom: 3px;">
              <span style="width: 80px;">CGST</span>
              <span>: ₹${totalCGST.toFixed(2)}</span>
            </div>
            <div style="display: flex; margin-bottom: 3px;">
              <span style="width: 80px;">IGST</span>
              <span>: ₹0.00</span>
            </div>
            <div style="display: flex; margin-bottom: 5px;">
              <span style="width: 80px;">ROUND OFF</span>
              <span>: ₹${roundOff.toFixed(2)}</span>
            </div>
            <div style="display: flex; font-weight: bold; border-top: 1px solid #000; padding-top: 5px;">
              <span style="width: 80px;">TOTAL</span>
              <span>: ₹${roundedTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Amount in Words -->
      <div style="border-top: 1px solid #000; border-bottom: 1px solid #000; padding: 10px 0; margin-bottom: 15px; font-size: 13px;">
        <strong>AMOUNT IN WORDS: ${convertAmountToWords(roundedTotal)}</strong>
      </div>

      <!-- Notes and Signature -->
      <div style="display: flex; gap: 20px; margin-bottom: 15px;">
        <div style="flex: 1; font-size: 12px;">
          ${docData.notes ? `
            <div style="border: 1px solid #000; padding: 10px;">
              <strong>NOTES:</strong>
              <div style="white-space: pre-wrap; margin-top: 5px;">${docData.notes}</div>
            </div>
          ` : ''}
        </div>
        <div style="width: 150px; text-align: center; font-size: 12px;">
          <div style="height: 40px; border-bottom: 1px solid #000; margin-bottom: 5px;"></div>
          <div>Authorized Signature</div>
        </div>
      </div>

      <!-- Footer -->
      <div style="text-align: center; font-size: 11px; color: #666;">
        <div>Certified that All the particulars shown in the Above Tax Invoice are true and Correct in all respects</div>
      </div>
    </div>
  `;

  return container;
};
