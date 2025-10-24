import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { MockedProvider } from '@apollo/client/testing'
import { BrowserRouter } from 'react-router-dom'
import Dashboard from '../../pages/Dashboard'
import { GET_SALES_REPORT, GET_INVENTORY_REPORT, GET_LOW_STOCK_PRODUCTS } from '../../graphql/queries'

const mockSalesReport = {
  request: {
    query: GET_SALES_REPORT,
    variables: {
      dateFrom: expect.any(String),
      dateTo: expect.any(String)
    }
  },
  result: {
    data: {
      salesReport: {
        totalSales: 1000.0,
        totalItems: 50,
        totalTransactions: 10,
        averageSale: 100.0
      }
    }
  }
}

const mockInventoryReport = {
  request: {
    query: GET_INVENTORY_REPORT
  },
  result: {
    data: {
      inventoryReport: {
        totalProducts: 25,
        lowStockProducts: 3,
        outOfStockProducts: 1,
        totalInventoryValue: 5000.0
      }
    }
  }
}

const mockLowStockProducts = {
  request: {
    query: GET_LOW_STOCK_PRODUCTS
  },
  result: {
    data: {
      lowStockProducts: [
        {
          id: '1',
          name: 'Test Product',
          sku: 'TEST001',
          quantity: 5,
          price: 10.0,
          category: { id: '1', name: 'Test Category' },
          supplier: { id: '1', name: 'Test Supplier' }
        }
      ]
    }
  }
}

const renderDashboard = () => {
  return render(
    <MockedProvider mocks={[mockSalesReport, mockInventoryReport, mockLowStockProducts]} addTypename={false}>
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    </MockedProvider>
  )
}

describe('Dashboard Component', () => {
  it('renders dashboard title', () => {
    renderDashboard()
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Overview of your business performance')).toBeInTheDocument()
  })

  it('displays sales statistics', async () => {
    renderDashboard()
    
    await waitFor(() => {
      expect(screen.getByText('$1000.00')).toBeInTheDocument()
      expect(screen.getByText('10')).toBeInTheDocument()
      expect(screen.getByText('50')).toBeInTheDocument()
      expect(screen.getByText('$100.00')).toBeInTheDocument()
    })
  })

  it('displays inventory statistics', async () => {
    renderDashboard()
    
    await waitFor(() => {
      expect(screen.getByText('25')).toBeInTheDocument()
      expect(screen.getByText('3')).toBeInTheDocument()
      expect(screen.getByText('1')).toBeInTheDocument()
      expect(screen.getByText('$5000.00')).toBeInTheDocument()
    })
  })

  it('shows low stock alert when products are low', async () => {
    renderDashboard()
    
    await waitFor(() => {
      expect(screen.getByText('Low Stock Alert')).toBeInTheDocument()
      expect(screen.getByText('Test Product')).toBeInTheDocument()
    })
  })

  it('displays quick action buttons', () => {
    renderDashboard()
    
    expect(screen.getByText('Start New Sale')).toBeInTheDocument()
    expect(screen.getByText('Manage Products')).toBeInTheDocument()
    expect(screen.getByText('View Reports')).toBeInTheDocument()
  })
})
