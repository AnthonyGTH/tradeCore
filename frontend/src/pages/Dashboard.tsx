import React from 'react'
import { useQuery } from '@apollo/client'
import { GET_SALES_REPORT, GET_INVENTORY_REPORT, GET_LOW_STOCK_PRODUCTS } from '../graphql/queries'
import { TrendingUp, Package, AlertTriangle, DollarSign } from 'lucide-react'

const Dashboard: React.FC = () => {
  const { data: salesData, loading: salesLoading } = useQuery(GET_SALES_REPORT, {
    variables: {
      dateFrom: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      dateTo: new Date().toISOString().split('T')[0]
    }
  })

  const { data: inventoryData, loading: inventoryLoading } = useQuery(GET_INVENTORY_REPORT)
  const { data: lowStockData, loading: lowStockLoading } = useQuery(GET_LOW_STOCK_PRODUCTS)

  const stats = [
    {
      name: 'Total Sales (7 days)',
      value: `$${salesData?.salesReport?.totalSales?.toFixed(2) || '0.00'}`,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      name: 'Total Products',
      value: inventoryData?.inventoryReport?.totalProducts || 0,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'Low Stock Items',
      value: inventoryData?.inventoryReport?.lowStockProducts || 0,
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      name: 'Transactions (7 days)',
      value: salesData?.salesReport?.totalTransactions || 0,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  if (salesLoading || inventoryLoading || lowStockLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Overview of your business performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Low Stock Alert */}
      {lowStockData?.lowStockProducts?.length > 0 && (
        <div className="card">
          <div className="flex items-center mb-4">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">Low Stock Alert</h3>
          </div>
          <div className="space-y-2">
            {lowStockData.lowStockProducts.slice(0, 5).map((product: any) => (
              <div key={product.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-600">SKU: {product.sku}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-yellow-800">Qty: {product.quantity}</p>
                  <p className="text-sm text-gray-600">{product.category.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/pos"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center">
              <div className="p-2 bg-primary-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary-600" />
              </div>
              <div className="ml-3">
                <p className="font-medium text-gray-900">Start New Sale</p>
                <p className="text-sm text-gray-600">Process a transaction</p>
              </div>
            </div>
          </a>
          
          <a
            href="/products"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Package className="h-5 w-5 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="font-medium text-gray-900">Manage Products</p>
                <p className="text-sm text-gray-600">Add or edit products</p>
              </div>
            </div>
          </a>
          
          <a
            href="/reports"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="font-medium text-gray-900">View Reports</p>
                <p className="text-sm text-gray-600">Analytics and insights</p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
