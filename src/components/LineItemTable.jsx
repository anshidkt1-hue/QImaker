import { Trash2, Plus } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

export default function LineItemTable({
  items,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
}) {
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">
                Description
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700 text-sm w-20">
                HSN
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700 text-sm w-20">
                Qty
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700 text-sm w-28">
                Unit Price
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700 text-sm w-20">
                Tax %
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700 text-sm w-28">
                Total
              </th>
              <th className="text-center py-3 px-4 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => {
              const itemTotal =
                (item.quantity * item.unitPrice) +
                (item.quantity * item.unitPrice * item.taxRate) / 100;

              return (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        onUpdateItem(index, { description: e.target.value })
                      }
                      placeholder="Service or product description"
                      className="input-field text-sm w-full"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <input
                      type="text"
                      value={item.hsn || ''}
                      onChange={(e) =>
                        onUpdateItem(index, { hsn: e.target.value })
                      }
                      placeholder="HSN"
                      className="input-field text-sm text-center"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        onUpdateItem(index, {
                          quantity: Math.max(0, parseFloat(e.target.value) || 0),
                        })
                      }
                      placeholder="1"
                      className="input-field text-sm text-center"
                      min="0"
                      step="0.01"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <input
                      type="number"
                      value={item.unitPrice}
                      onChange={(e) =>
                        onUpdateItem(index, {
                          unitPrice: Math.max(0, parseFloat(e.target.value) || 0),
                        })
                      }
                      placeholder="0.00"
                      className="input-field text-sm text-right"
                      min="0"
                      step="0.01"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <input
                      type="number"
                      value={item.taxRate}
                      onChange={(e) =>
                        onUpdateItem(index, {
                          taxRate: Math.max(0, parseFloat(e.target.value) || 0),
                        })
                      }
                      placeholder="0"
                      className="input-field text-sm text-center"
                      min="0"
                      max="100"
                      step="0.01"
                    />
                  </td>
                  <td className="py-3 px-4 text-right font-medium text-gray-900">
                    {formatCurrency(itemTotal)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => onRemoveItem(index)}
                      className="p-1.5 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <button
        onClick={onAddItem}
        className="w-full btn btn-secondary flex items-center justify-center gap-2 py-2"
      >
        <Plus className="w-4 h-4" />
        Add Line Item
      </button>
    </div>
  );
}
