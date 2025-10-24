import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { onError } from '@apollo/client/link/error'
import { MockedProvider } from '@apollo/client/testing'
import { 
  mockUsers, 
  mockProducts, 
  mockCategories, 
  mockSuppliers, 
  mockSales, 
  mockSalesReport, 
  mockInventoryReport,
  mockFeatureFlags 
} from './mockData'

// Mock GraphQL responses
export const mockResponses = [
  // Login mutation
  {
    request: {
      query: require('../graphql/mutations').LOGIN_MUTATION,
      variables: {
        email: 'admin@tradecore.com',
        password: 'password123'
      }
    },
    result: {
      data: {
        login: {
          token: 'mock-jwt-token',
          user: mockUsers[0]
        }
      }
    }
  },
  {
    request: {
      query: require('../graphql/mutations').LOGIN_MUTATION,
      variables: {
        email: 'manager@tradecore.com',
        password: 'password123'
      }
    },
    result: {
      data: {
        login: {
          token: 'mock-jwt-token',
          user: mockUsers[1]
        }
      }
    }
  },
  {
    request: {
      query: require('../graphql/mutations').LOGIN_MUTATION,
      variables: {
        email: 'cashier@tradecore.com',
        password: 'password123'
      }
    },
    result: {
      data: {
        login: {
          token: 'mock-jwt-token',
          user: mockUsers[2]
        }
      }
    }
  },
  // Current user query
  {
    request: {
      query: require('../graphql/queries').GET_CURRENT_USER
    },
    result: {
      data: {
        currentUser: mockUsers[0]
      }
    }
  },
  // Feature flags query
  {
    request: {
      query: require('../graphql/queries').GET_FEATURE_FLAGS
    },
    result: {
      data: {
        featureFlags: mockFeatureFlags
      }
    }
  },
  // Products query
  {
    request: {
      query: require('../graphql/queries').GET_PRODUCTS,
      variables: { active: true }
    },
    result: {
      data: {
        products: mockProducts
      }
    }
  },
  // Categories query
  {
    request: {
      query: require('../graphql/queries').GET_CATEGORIES
    },
    result: {
      data: {
        categories: mockCategories
      }
    }
  },
  // Suppliers query
  {
    request: {
      query: require('../graphql/queries').GET_SUPPLIERS
    },
    result: {
      data: {
        suppliers: mockSuppliers
      }
    }
  },
  // Sales query
  {
    request: {
      query: require('../graphql/queries').GET_SALES,
      variables: { limit: 10 }
    },
    result: {
      data: {
        sales: mockSales
      }
    }
  },
  // Sales report query
  {
    request: {
      query: require('../graphql/queries').GET_SALES_REPORT,
      variables: {
        dateFrom: expect.any(String),
        dateTo: expect.any(String)
      }
    },
    result: {
      data: {
        salesReport: mockSalesReport
      }
    }
  },
  // Inventory report query
  {
    request: {
      query: require('../graphql/queries').GET_INVENTORY_REPORT
    },
    result: {
      data: {
        inventoryReport: mockInventoryReport
      }
    }
  },
  // Low stock products query
  {
    request: {
      query: require('../graphql/queries').GET_LOW_STOCK_PRODUCTS
    },
    result: {
      data: {
        lowStockProducts: mockProducts.filter(p => p.lowStock)
      }
    }
  }
]

// Create mock Apollo client
export const createMockClient = () => {
  const httpLink = createHttpLink({
    uri: 'http://localhost:3001/graphql',
  })

  const authLink = setContext((_, { headers }) => {
    const token = localStorage.getItem('token')
    return {
      headers: {
        ...headers,
        authorization: token ? `Bearer ${token}` : "",
      }
    }
  })

  const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
    if (graphQLErrors) {
      graphQLErrors.forEach(({ message, locations, path }) => {
        console.error(`GraphQL error: Message: ${message}, Location: ${locations}, Path: ${path}`)
      })
    }

    if (networkError) {
      console.error(`Network error: ${networkError}`)
    }
  })

  const cache = new InMemoryCache({
    typePolicies: {
      Product: {
        fields: {
          saleItems: {
            merge(existing = [], incoming) {
              return [...existing, ...incoming]
            }
          }
        }
      },
      Sale: {
        fields: {
          saleItems: {
            merge(existing = [], incoming) {
              return [...existing, ...incoming]
            }
          }
        }
      }
    }
  })

  return new ApolloClient({
    link: errorLink.concat(authLink).concat(httpLink),
    cache,
    defaultOptions: {
      watchQuery: {
        errorPolicy: 'all',
      },
      query: {
        errorPolicy: 'all',
      },
    },
  })
}
