import { gql } from '@apollo/client';

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      description
      sku
      price
      cost
      quantity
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
    }
  }
`;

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
    }
  }
`;

export const GET_CATEGORIES = gql`
  query GetCategories {
    categories {
      id
      name
      products {
        id
        name
        price
        quantity
      }
    }
  }
`;

export const GET_SUPPLIERS = gql`
  query GetSuppliers {
    suppliers {
      id
      name
      email
      phone
      products {
        id
        name
        price
        quantity
      }
    }
  }
`;

export const GET_SALES = gql`
  query GetSales {
    sales {
      id
      totalAmount
      taxAmount
      discountAmount
      paymentMethod
      status
      createdAt
      user {
        id
        name
        email
        role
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
`;

export const GET_SALE = gql`
  query GetSale($id: ID!) {
    sale(id: $id) {
      id
      totalAmount
      taxAmount
      discountAmount
      paymentMethod
      status
      createdAt
      user {
        id
        name
        email
        role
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
`;

export const GET_LOW_STOCK_PRODUCTS = gql`
  query GetLowStockProducts {
    lowStockProducts {
      id
      name
      description
      sku
      price
      quantity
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
`;

export const GET_SALES_REPORT = gql`
  query GetSalesReport($startDate: String, $endDate: String) {
    salesReport(startDate: $startDate, endDate: $endDate) {
      totalSales
      totalTransactions
      averageSale
      topProducts {
        product {
          id
          name
          sku
        }
        quantitySold
        revenue
      }
    }
  }
`;
