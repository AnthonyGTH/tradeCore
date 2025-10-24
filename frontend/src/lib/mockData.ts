// Mock data for development without backend
export const mockUsers = [
  {
    id: '1',
    email: 'admin@tradecore.com',
    role: 'admin',
    firstName: 'Admin',
    lastName: 'User'
  },
  {
    id: '2',
    email: 'manager@tradecore.com',
    role: 'manager',
    firstName: 'Manager',
    lastName: 'User'
  },
  {
    id: '3',
    email: 'cashier@tradecore.com',
    role: 'cashier',
    firstName: 'Cashier',
    lastName: 'User'
  }
]

export const mockProducts = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    description: 'Latest Apple smartphone with advanced features',
    sku: 'IPH15PRO-128',
    price: 999.99,
    cost: 800.00,
    quantity: 25,
    imageUrl: 'https://via.placeholder.com/150',
    active: true,
    lowStock: false,
    inStock: true,
    profitMargin: 25.0,
    totalSales: 15,
    revenue: 14999.85,
    category: {
      id: '1',
      name: 'Smartphones'
    },
    supplier: {
      id: '1',
      name: 'Tech Solutions Inc.'
    },
    inventoryAdjustments: []
  },
  {
    id: '2',
    name: 'MacBook Pro 16"',
    description: 'High-performance laptop for professionals',
    sku: 'MBP16-M3',
    price: 2499.99,
    cost: 2000.00,
    quantity: 10,
    imageUrl: 'https://via.placeholder.com/150',
    active: true,
    lowStock: false,
    inStock: true,
    profitMargin: 25.0,
    totalSales: 8,
    revenue: 19999.92,
    category: {
      id: '2',
      name: 'Laptops'
    },
    supplier: {
      id: '1',
      name: 'Tech Solutions Inc.'
    },
    inventoryAdjustments: []
  },
  {
    id: '3',
    name: 'Men\'s Cotton T-Shirt',
    description: 'Comfortable cotton t-shirt for everyday wear',
    sku: 'TSHIRT-M-BLK',
    price: 19.99,
    cost: 12.00,
    quantity: 50,
    imageUrl: 'https://via.placeholder.com/150',
    active: true,
    lowStock: false,
    inStock: true,
    profitMargin: 66.6,
    totalSales: 25,
    revenue: 499.75,
    category: {
      id: '3',
      name: 'Men\'s Clothing'
    },
    supplier: {
      id: '2',
      name: 'Fashion Forward Ltd.'
    },
    inventoryAdjustments: []
  },
  {
    id: '4',
    name: 'Low Stock Item',
    description: 'This item is running low on stock',
    sku: 'LOW-STOCK-001',
    price: 15.99,
    cost: 10.00,
    quantity: 3,
    imageUrl: 'https://via.placeholder.com/150',
    active: true,
    lowStock: true,
    inStock: true,
    profitMargin: 59.9,
    totalSales: 12,
    revenue: 191.88,
    category: {
      id: '1',
      name: 'Electronics'
    },
    supplier: {
      id: '1',
      name: 'Tech Solutions Inc.'
    },
    inventoryAdjustments: []
  }
]

export const mockCategories = [
  { id: '1', name: 'Electronics', description: 'Electronic devices and accessories' },
  { id: '2', name: 'Laptops', description: 'Portable computers' },
  { id: '3', name: 'Men\'s Clothing', description: 'Men\'s apparel' },
  { id: '4', name: 'Women\'s Clothing', description: 'Women\'s apparel' }
]

export const mockSuppliers = [
  {
    id: '1',
    name: 'Tech Solutions Inc.',
    email: 'orders@techsolutions.com',
    phone: '+1-555-0123',
    address: '123 Tech Street, Silicon Valley, CA 94000',
    contactPerson: 'John Smith',
    contactInfo: 'orders@techsolutions.com - +1-555-0123'
  },
  {
    id: '2',
    name: 'Fashion Forward Ltd.',
    email: 'orders@fashionforward.com',
    phone: '+1-555-0456',
    address: '456 Fashion Ave, New York, NY 10001',
    contactPerson: 'Jane Doe',
    contactInfo: 'orders@fashionforward.com - +1-555-0456'
  }
]

export const mockSales = [
  {
    id: '1',
    totalAmount: 1019.98,
    taxAmount: 101.99,
    discountAmount: 0,
    paymentMethod: 'card',
    status: 'completed',
    notes: '',
    subtotal: 917.99,
    itemCount: 2,
    createdAt: new Date().toISOString(),
    user: {
      id: '3',
      email: 'cashier@tradecore.com',
      firstName: 'Cashier',
      lastName: 'User'
    },
    saleItems: [
      {
        id: '1',
        quantity: 1,
        unitPrice: 999.99,
        subtotal: 999.99,
        product: {
          id: '1',
          name: 'iPhone 15 Pro',
          sku: 'IPH15PRO-128'
        }
      },
      {
        id: '2',
        quantity: 1,
        unitPrice: 19.99,
        subtotal: 19.99,
        product: {
          id: '3',
          name: 'Men\'s Cotton T-Shirt',
          sku: 'TSHIRT-M-BLK'
        }
      }
    ]
  }
]

export const mockSalesReport = {
  dateFrom: '2024-01-01',
  dateTo: '2024-01-31',
  totalSales: 15000.0,
  totalItems: 45,
  totalTransactions: 12,
  averageSale: 1250.0
}

export const mockInventoryReport = {
  totalProducts: 4,
  lowStockProducts: 1,
  outOfStockProducts: 0,
  totalInventoryValue: 12500.0
}

export const mockFeatureFlags = [
  'new_checkout_ui',
  'digital_wallet_payments',
  'advanced_reports'
]
