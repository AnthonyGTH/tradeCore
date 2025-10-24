import { gql } from '@apollo/client';

export const LOGIN_USER = gql`
  mutation LoginUser($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        email
        name
        role
      }
    }
  }
`;

export const CREATE_SALE = gql`
  mutation CreateSale($input: SaleInput!) {
    createSale(input: $input) {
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

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($id: ID!, $input: ProductInput!) {
    updateProduct(id: $id, input: $input) {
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

export const ADJUST_INVENTORY = gql`
  mutation AdjustInventory($productId: ID!, $quantityChange: Int!, $reason: String!, $notes: String) {
    adjustInventory(productId: $productId, quantityChange: $quantityChange, reason: $reason, notes: $notes) {
      id
      quantityChange
      reason
      notes
      createdAt
      product {
        id
        name
        sku
        quantity
      }
      user {
        id
        name
        email
      }
    }
  }
`;

export const CREATE_PRODUCT = gql`
  mutation CreateProduct($input: ProductInput!) {
    createProduct(input: $input) {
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
