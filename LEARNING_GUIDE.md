# Learning Guide - TradeCore

This guide explains the key concepts and patterns implemented in this full-stack sales and inventory management system. Each section covers important topics for mastering React, Ruby on Rails, and GraphQL.

## Table of Contents

1. [Rails Request Lifecycle](#rails-request-lifecycle)
2. [ActiveRecord Query Optimization](#activerecord-query-optimization)
3. [Background Jobs with Sidekiq](#background-jobs-with-sidekiq)
4. [GraphQL API Design](#graphql-api-design)
5. [Caching Strategies](#caching-strategies)
6. [Feature Flags & A/B Testing](#feature-flags--ab-testing)
7. [React + Apollo Client](#react--apollo-client)
8. [TypeScript Best Practices](#typescript-best-practices)
9. [Testing Strategies](#testing-strategies)

## Rails Request Lifecycle

### Understanding the Middleware Stack

Rails processes requests through a middleware stack. In our application, we can see this in action:

```ruby
# config/application.rb
config.middleware.use Rack::Cors
config.middleware.use ActionDispatch::Cookies
config.middleware.use ActionDispatch::Session::CookieStore
```

### Request Flow Example

1. **Routing** - Routes determine which controller action to call
2. **Controller** - Handles the request and prepares data
3. **Model** - Business logic and database interactions
4. **View/Serializer** - Formats the response
5. **Middleware** - Post-processing (CORS, caching, etc.)

### Key Learning Points

- **Before Actions**: Authentication, authorization, parameter filtering
- **Strong Parameters**: Secure parameter handling
- **Rescue From**: Error handling and custom exceptions
- **Around Actions**: Logging, timing, resource management

## ActiveRecord Query Optimization

### N+1 Query Problem

The classic N+1 problem occurs when you fetch a collection and then access associated records for each item:

```ruby
# BAD: N+1 queries
sales = Sale.all
sales.each do |sale|
  puts sale.user.name  # Each iteration hits the database
end

# GOOD: Use includes
sales = Sale.includes(:user, :sale_items => :product)
sales.each do |sale|
  puts sale.user.name  # No additional queries
end
```

### Optimization Techniques

1. **Includes**: Preload associations
2. **Joins**: Join tables for filtering
3. **Select**: Choose specific columns
4. **Counter Cache**: Cache association counts
5. **Batch Loading**: Load records in batches

### Example Implementation

```ruby
# app/models/sale.rb
class Sale < ApplicationRecord
  belongs_to :user
  has_many :sale_items, dependent: :destroy
  has_many :products, through: :sale_items
  
  # Counter cache for performance
  counter_culture :user, column_name: :sales_count
end

# app/graphql/types/sale_type.rb
class Types::SaleType < Types::BaseObject
  field :user, Types::UserType, null: false
  field :sale_items, [Types::SaleItemType], null: false
  
  def user
    # This will use the preloaded association
    object.user
  end
end
```

## Background Jobs with Sidekiq

### Why Background Jobs?

Background jobs handle time-consuming tasks without blocking the main request:

- Email sending
- Report generation
- Data processing
- External API calls
- File uploads

### Sidekiq Implementation

```ruby
# app/jobs/low_stock_alert_job.rb
class LowStockAlertJob < ApplicationJob
  queue_as :default
  
  def perform(product_id)
    product = Product.find(product_id)
    return unless product.low_stock?
    
    # Send email to managers
    LowStockMailer.alert(product).deliver_now
  end
end

# Trigger from model
class Product < ApplicationRecord
  after_update :check_low_stock
  
  private
  
  def check_low_stock
    if saved_change_to_quantity? && low_stock?
      LowStockAlertJob.perform_later(id)
    end
  end
end
```

### Job Monitoring

- **Sidekiq Web UI**: Monitor job status and performance
- **Retry Logic**: Handle failed jobs gracefully
- **Queue Management**: Prioritize different job types

## GraphQL API Design

### Schema Design Principles

1. **Type Safety**: Strong typing for all fields
2. **Nested Queries**: Allow related data fetching
3. **Input Types**: Structured mutation inputs
4. **Error Handling**: Field-level error reporting

### Example Schema

```ruby
# app/graphql/types/query_type.rb
class Types::QueryType < Types::BaseObject
  field :products, [Types::ProductType], null: false do
    argument :category_id, ID, required: false
    argument :search, String, required: false
  end
  
  field :product, Types::ProductType, null: true do
    argument :id, ID, required: true
  end
  
  def products(category_id: nil, search: nil)
    products = Product.includes(:category, :supplier)
    products = products.where(category_id: category_id) if category_id
    products = products.search(search) if search
    products
  end
end
```

### N+1 Prevention in GraphQL

```ruby
# app/graphql/loaders/association_loader.rb
class Loaders::AssociationLoader < GraphQL::Batch::Loader
  def initialize(model, association_name)
    @model = model
    @association_name = association_name
  end
  
  def perform(records)
    preloader = ActiveRecord::Associations::Preloader.new(
      records: records,
      associations: @association_name
    )
    preloader.call
    
    records.each { |record| fulfill(record, record.public_send(@association_name)) }
  end
end

# Usage in resolvers
def category
  Loaders::AssociationLoader.for(Product, :category).load(object)
end
```

## Caching Strategies

### Fragment Caching

Cache expensive view fragments:

```ruby
# app/views/products/index.html.erb
<% cache "products-#{Product.maximum(:updated_at)}" do %>
  <% @products.each do |product| %>
    <% cache product do %>
      <%= render product %>
    <% end %>
  <% end %>
<% end %>
```

### Low-Level Caching

Cache expensive calculations:

```ruby
# app/services/sales_report_service.rb
class SalesReportService
  def self.daily_sales(date)
    Rails.cache.fetch("daily_sales_#{date}", expires_in: 1.hour) do
      Sale.where(created_at: date.beginning_of_day..date.end_of_day)
          .sum(:total_amount)
    end
  end
end
```

### Redis Caching

```ruby
# config/initializers/redis.rb
Redis.current = Redis.new(url: ENV['REDIS_URL'])

# Usage
class Product < ApplicationRecord
  def self.cached_all
    Rails.cache.fetch("products_all", expires_in: 30.minutes) do
      includes(:category, :supplier).to_a
    end
  end
end
```

## Feature Flags & A/B Testing

### Flipper Setup

```ruby
# config/initializers/flipper.rb
require 'flipper/adapters/redis'

Flipper.configure do |config|
  config.default do
    Flipper.new(Flipper::Adapters::Redis.new(Redis.current))
  end
end

# Enable features
Flipper.enable(:new_checkout_ui, User.find(1))  # For specific user
Flipper.enable(:new_checkout_ui, 0.1)           # For 10% of users
```

### Usage in GraphQL

```ruby
# app/graphql/types/query_type.rb
def checkout_options
  if Flipper.enabled?(:new_checkout_ui, context[:current_user])
    ['cash', 'card', 'digital_wallet']
  else
    ['cash', 'card']
  end
end
```

### Frontend Integration

```typescript
// hooks/useFeatureFlag.ts
export const useFeatureFlag = (flag: string) => {
  const { data } = useQuery(GET_FEATURE_FLAGS);
  return data?.featureFlags?.[flag] || false;
};

// Component usage
const NewCheckoutUI = () => {
  const showNewUI = useFeatureFlag('new_checkout_ui');
  
  return showNewUI ? <NewCheckout /> : <LegacyCheckout />;
};
```

## React + Apollo Client

### Apollo Client Setup

```typescript
// apollo/client.ts
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: 'http://localhost:3001/graphql',
});

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    }
  };
});

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache({
    typePolicies: {
      Product: {
        fields: {
          saleItems: {
            merge(existing = [], incoming) {
              return [...existing, ...incoming];
            }
          }
        }
      }
    }
  }),
});
```

### Optimistic Updates

```typescript
// mutations/createSale.ts
const CREATE_SALE = gql`
  mutation CreateSale($input: SaleInput!) {
    createSale(input: $input) {
      id
      totalAmount
      status
    }
  }
`;

export const useCreateSale = () => {
  const [createSale, { loading, error }] = useMutation(CREATE_SALE, {
    optimisticResponse: {
      createSale: {
        id: 'temp-id',
        totalAmount: 0,
        status: 'pending',
        __typename: 'Sale'
      }
    },
    update: (cache, { data }) => {
      // Update cache with real data
      cache.modify({
        fields: {
          sales(existingSales = []) {
            return [...existingSales, data.createSale];
          }
        }
      });
    }
  });

  return { createSale, loading, error };
};
```

## TypeScript Best Practices

### Type Safety

```typescript
// types/graphql.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: Category;
  supplier: Supplier;
}

export interface SaleInput {
  items: SaleItemInput[];
  paymentMethod: PaymentMethod;
  discountAmount?: number;
}

// Component with proper typing
interface ProductListProps {
  products: Product[];
  onProductSelect: (product: Product) => void;
  loading: boolean;
}

export const ProductList: React.FC<ProductListProps> = ({
  products,
  onProductSelect,
  loading
}) => {
  // Component implementation
};
```

### Custom Hooks

```typescript
// hooks/useProducts.ts
export const useProducts = (filters?: ProductFilters) => {
  const { data, loading, error, refetch } = useQuery(GET_PRODUCTS, {
    variables: { filters },
    errorPolicy: 'all'
  });

  const [createProduct] = useMutation(CREATE_PRODUCT, {
    refetchQueries: [GET_PRODUCTS]
  });

  return {
    products: data?.products || [],
    loading,
    error,
    refetch,
    createProduct
  };
};
```

## Testing Strategies

### Backend Testing (RSpec)

```ruby
# spec/models/sale_spec.rb
RSpec.describe Sale, type: :model do
  describe 'validations' do
    it { should validate_presence_of(:user) }
    it { should validate_presence_of(:total_amount) }
    it { should validate_numericality_of(:total_amount) }
  end

  describe 'associations' do
    it { should belong_to(:user) }
    it { should have_many(:sale_items) }
  end

  describe '#calculate_total' do
    it 'calculates total with tax and discount' do
      sale = build(:sale, subtotal: 100, tax_rate: 0.1, discount_amount: 10)
      expect(sale.calculate_total).to eq(100)
    end
  end
end
```

### Frontend Testing (Jest + RTL)

```typescript
// __tests__/components/ProductList.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { ProductList } from '../ProductList';
import { GET_PRODUCTS } from '../queries';

const mocks = [
  {
    request: {
      query: GET_PRODUCTS,
      variables: {}
    },
    result: {
      data: {
        products: [
          { id: '1', name: 'Product 1', price: 10.99 }
        ]
      }
    }
  }
];

describe('ProductList', () => {
  it('renders products correctly', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <ProductList />
      </MockedProvider>
    );

    expect(await screen.findByText('Product 1')).toBeInTheDocument();
  });

  it('handles product selection', async () => {
    const onSelect = jest.fn();
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <ProductList onProductSelect={onSelect} />
      </MockedProvider>
    );

    fireEvent.click(await screen.findByText('Product 1'));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({
      id: '1',
      name: 'Product 1'
    }));
  });
});
```

## Performance Optimization

### Database Indexing

```ruby
# db/migrate/add_indexes.rb
class AddIndexes < ActiveRecord::Migration[7.1]
  def change
    add_index :products, :sku, unique: true
    add_index :products, :category_id
    add_index :sales, :user_id
    add_index :sales, :created_at
    add_index :sale_items, :sale_id
    add_index :sale_items, :product_id
  end
end
```

### Query Optimization

```ruby
# app/services/sales_analytics_service.rb
class SalesAnalyticsService
  def self.daily_revenue(date_range)
    Sale.joins(:sale_items)
        .where(created_at: date_range)
        .group('DATE(sales.created_at)')
        .sum('sale_items.quantity * sale_items.unit_price')
  end
end
```

This learning guide provides a comprehensive overview of the patterns and concepts implemented in the TradeCore system. Each section includes practical examples and best practices for building scalable, maintainable full-stack applications.
