import React, { useState } from 'react'
import { useQuery, useMutation } from '@apollo/client'
import { GET_PRODUCTS } from '../graphql/queries'
import { ADJUST_INVENTORY } from '../graphql/mutations'
import { Package, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'

const Inventory: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [adjustmentData, setAdjustmentData] = useState({
    quantityChange: '',
    reason: '',
    notes: ''
  })

  const { data: productsData, loading, refetch } = useQuery(GET_PRODUCTS)
  const [adjustInventory] = useMutation(ADJUST_INVENTORY, {
    onCompleted: () => {
      setSelectedProduct(null)
      setAdjustmentData({ quantityChange: '', reason: '', notes: '' })
      refetch()
      alert('Inventory adjusted successfully!')
    }
  })

  const products = productsData?.products || []

  const handleAdjustment = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedProduct) return

    try {
      await adjustInventory({
        variables: {
          input: {
            productId: selectedProduct.id,
            quantityChange: parseInt(adjustmentData.quantityChange),
            reason: adjustmentData.reason,
            notes: adjustmentData.notes
          }
        }
      })
    } catch (error) {
      console.error('Error adjusting inventory:', error)
      alert('Error adjusting inventory')
    }
  }

  const reasons = [
    'stock_take',
    'damaged',
    'lost',
    'found',
    'purchase',
    'return'
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
        <p className="text-gray-600">Track and adjust product quantities</p>
      </div>

      {/* Low Stock Alert */}
      {products.filter((p: any) => p.lowStock).length > 0 && (
        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
            <h3 className="text-lg font-medium text-yellow-800">Low Stock Alert</h3>
          </div>
          <p className="text-yellow-700 mt-2">
            {products.filter((p: any) => p.lowStock).length} products are running low on stock.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Products List */}
        <div className="lg:col-span-2">
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Products</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {products.map((product: any) => (
                <div
                  key={product.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedProduct?.id === product.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{product.name}</h4>
                      <p className="text-sm text-gray-600">SKU: {product.sku}</p>
                    </div>
                    <div className="text-right">
                      <div className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        product.lowStock 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : product.quantity === 0
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {product.quantity} units
                      </div>
                      <p className="text-sm text-gray-600 mt-1">${product.price.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Adjustment Form */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Adjust Inventory</h3>
          
          {selectedProduct ? (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900">{selectedProduct.name}</h4>
                <p className="text-sm text-gray-600">Current Stock: {selectedProduct.quantity}</p>
              </div>

              <form onSubmit={handleAdjustment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity Change
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      required
                      className="input"
                      value={adjustmentData.quantityChange}
                      onChange={(e) => setAdjustmentData({ ...adjustmentData, quantityChange: e.target.value })}
                      placeholder="Enter quantity change"
                    />
                    <div className="flex space-x-1">
                      <button
                        type="button"
                        onClick={() => setAdjustmentData({ 
                          ...adjustmentData, 
                          quantityChange: Math.abs(parseInt(adjustmentData.quantityChange) || 0).toString() 
                        })}
                        className="p-2 text-green-600 hover:bg-green-50 rounded"
                        title="Positive (Add Stock)"
                      >
                        <TrendingUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setAdjustmentData({ 
                          ...adjustmentData, 
                          quantityChange: (-Math.abs(parseInt(adjustmentData.quantityChange) || 0)).toString() 
                        })}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Negative (Remove Stock)"
                      >
                        <TrendingDown className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason
                  </label>
                  <select
                    required
                    className="input"
                    value={adjustmentData.reason}
                    onChange={(e) => setAdjustmentData({ ...adjustmentData, reason: e.target.value })}
                  >
                    <option value="">Select Reason</option>
                    {reasons.map((reason) => (
                      <option key={reason} value={reason}>
                        {reason.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes
                  </label>
                  <textarea
                    className="input"
                    rows={3}
                    value={adjustmentData.notes}
                    onChange={(e) => setAdjustmentData({ ...adjustmentData, notes: e.target.value })}
                    placeholder="Additional notes..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn btn-primary"
                >
                  Adjust Inventory
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Select a product to adjust inventory</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Inventory
