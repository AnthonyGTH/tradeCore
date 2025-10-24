import { gql } from '@apollo/client'

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        email
        role
        firstName
        lastName
      }
    }
  }
`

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
      imageUrl
      active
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
      imageUrl
      active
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

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`

export const CREATE_SALE = gql`
  mutation CreateSale($input: SaleInput!) {
    createSale(input: $input) {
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

export const COMPLETE_SALE = gql`
  mutation CompleteSale($id: ID!) {
    completeSale(id: $id) {
      id
      status
    }
  }
`

export const CANCEL_SALE = gql`
  mutation CancelSale($id: ID!) {
    cancelSale(id: $id) {
      id
      status
    }
  }
`

export const ADJUST_INVENTORY = gql`
  mutation AdjustInventory($input: InventoryAdjustmentInput!) {
    adjustInventory(input: $input) {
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
        email
        firstName
        lastName
      }
    }
  }
`

export const CREATE_CATEGORY = gql`
  mutation CreateCategory($input: CategoryInput!) {
    createCategory(input: $input) {
      id
      name
      description
      parent {
        id
        name
      }
    }
  }
`

export const CREATE_SUPPLIER = gql`
  mutation CreateSupplier($input: SupplierInput!) {
    createSupplier(input: $input) {
      id
      name
      email
      phone
      address
      contactPerson
    }
  }
`
