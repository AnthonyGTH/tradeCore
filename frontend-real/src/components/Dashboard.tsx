import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_SALES_REPORT, GET_LOW_STOCK_PRODUCTS } from '../graphql/queries';

const Dashboard: React.FC = () => {
  const { data: salesData, loading: salesLoading } = useQuery(GET_SALES_REPORT);
  const { data: lowStockData, loading: lowStockLoading } = useQuery(GET_LOW_STOCK_PRODUCTS);

  if (salesLoading || lowStockLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading dashboard...</div>
      </div>
    );
  }

  const salesReport = salesData?.salesReport;
  const lowStockProducts = lowStockData?.lowStockProducts || [];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Total Sales</h3>
          <p className="text-3xl font-bold text-green-600">
            ${salesReport?.totalSales?.toFixed(2) || '0.00'}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Transactions</h3>
          <p className="text-3xl font-bold text-blue-600">
            {salesReport?.totalTransactions || 0}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Average Sale</h3>
          <p className="text-3xl font-bold text-purple-600">
            ${salesReport?.averageSale?.toFixed(2) || '0.00'}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Low Stock Items</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {lowStockProducts.length}
          </p>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <span className="text-yellow-600 mr-2">⚠️</span>
            <h3 className="text-lg font-medium text-yellow-800">Low Stock Alert</h3>
          </div>
          <p className="text-yellow-700 mt-2">
            {lowStockProducts.length} product{lowStockProducts.length > 1 ? 's' : ''} running low on stock.
          </p>
          <div className="mt-4 space-y-2">
            {lowStockProducts.map((product: any) => (
              <div key={product.id} className="flex justify-between items-center p-3 bg-yellow-100 rounded border-l-4 border-yellow-400">
                <div>
                  <p className="font-medium text-yellow-900">{product.name}</p>
                  <p className="text-sm text-yellow-700">SKU: {product.sku}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-yellow-600">{product.quantity} units</p>
                  <p className="text-sm text-yellow-700">{product.category?.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Products */}
      {salesReport?.topProducts && salesReport.topProducts.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Top Selling Products</h3>
          <div className="space-y-3">
            {salesReport.topProducts.map((item: any, index: number) => (
              <div key={item.product.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-indigo-600 mr-3">#{index + 1}</span>
                  <div>
                    <p className="font-medium text-gray-900">{item.product.name}</p>
                    <p className="text-sm text-gray-600">SKU: {item.product.sku}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">${item.revenue.toFixed(2)}</p>
                  <p className="text-sm text-gray-600">{item.quantitySold} units sold</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
