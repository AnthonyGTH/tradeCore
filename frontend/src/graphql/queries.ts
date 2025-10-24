import { gql } from '@apollo/client'

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    currentUser {
      id
      email
      role
      firstName
      lastName
    }
  }
`

export const GET_FEATURE_FLAGS = gql`
  query GetFeatureFlags {
    featureFlags
  }
`

export const GET_PRODUCTS = gql`
  query GetProducts($categoryId: ID, $search: String, $lowStock: Boolean, $active: Boolean) {
    products(categoryId: $categoryId, search: $search, lowStock: $lowStock, active: $active) {
      id
      name
      description
      sku
      price
      cost
      quantity
      imageUrl
      active
      lowStock
      inStock
      profitMargin
      category {
        id
        name
      }
      supplier {
        id
        name
      }
    }
  }
`

export const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      description
      sku
      price
      cost
      quantity
      imageUrl
      active
      lowStock
      inStock
      profitMargin
      totalSales
      revenue
      category {
        id
        name
      }
      supplier {
        id
        name
        email
        phone
      }
      inventoryAdjustments {
        id
        quantityChange
        reason
        notes
        createdAt
        user {
          id
          email
        }
      }
    }
  }
`

export const GET_CATEGORIES = gql`
  query GetCategories($parentId: ID) {
    categories(parentId: $parentId) {
      id
      name
      description
      parent {
        id
        name
      }
      children {
        id
        name
      }
    }
  }
`

export const GET_SUPPLIERS = gql`
  query GetSuppliers {
    suppliers {
      id
      name
      email
      phone
      address
      contactPerson
      contactInfo
    }
  }
`

export const GET_SALES = gql`
  query GetSales($userId: ID, $status: String, $dateFrom: ISO8601Date, $dateTo: ISO8601Date, $limit: Int) {
    sales(userId: $userId, status: $status, dateFrom: $dateFrom, dateTo: $dateTo, limit: $limit) {
      id
      totalAmount
      taxAmount
      discountAmount
      paymentMethod
      status
      notes
      subtotal
      itemCount
      createdAt
      user {
        id
        email
        firstName
        lastName
      }
      saleItems {
        id
        quantity
        unitPrice
        subtotal
        product {
          id
          name
          sku
        }
      }
    }
  }
`

export const GET_SALE = gql`
  query GetSale($id: ID!) {
    sale(id: $id) {
      id
      totalAmount
      taxAmount
      discountAmount
      paymentMethod
      status
      notes
      subtotal
      itemCount
      createdAt
      user {
        id
        email
        firstName
        lastName
      }
      saleItems {
        id
        quantity
        unitPrice
        subtotal
        product {
          id
          name
          sku
          price
        }
      }
    }
  }
`

export const GET_LOW_STOCK_PRODUCTS = gql`
  query GetLowStockProducts($threshold: Int) {
    lowStockProducts(threshold: $threshold) {
      id
      name
      sku
      quantity
      price
      category {
        id
        name
      }
      supplier {
        id
        name
      }
    }
  }
`

export const GET_SALES_REPORT = gql`
  query GetSalesReport($dateFrom: ISO8601Date!, $dateTo: ISO8601Date!) {
    salesReport(dateFrom: $dateFrom, dateTo: $dateTo) {
      dateFrom
      dateTo
      totalSales
      totalItems
      totalTransactions
      averageSale
    }
  }
`

export const GET_INVENTORY_REPORT = gql`
  query GetInventoryReport {
    inventoryReport {
      totalProducts
      lowStockProducts
      outOfStockProducts
      totalInventoryValue
    }
  }
`
