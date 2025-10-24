class Types::QueryType < Types::BaseObject
  # Products
  field :products, [Types::ProductType], null: false do
    argument :category_id, ID, required: false
    argument :search, String, required: false
    argument :low_stock, Boolean, required: false
    argument :active, Boolean, required: false, default_value: true
  end

  field :product, Types::ProductType, null: true do
    argument :id, ID, required: true
  end

  field :low_stock_products, [Types::ProductType], null: false do
    argument :threshold, Integer, required: false, default_value: 10
  end

  # Categories
  field :categories, [Types::CategoryType], null: false do
    argument :parent_id, ID, required: false
  end

  field :category, Types::CategoryType, null: true do
    argument :id, ID, required: true
  end

  # Suppliers
  field :suppliers, [Types::SupplierType], null: false
  field :supplier, Types::SupplierType, null: true do
    argument :id, ID, required: true
  end

  # Sales
  field :sales, [Types::SaleType], null: false do
    argument :user_id, ID, required: false
    argument :status, String, required: false
    argument :date_from, GraphQL::Types::ISO8601Date, required: false
    argument :date_to, GraphQL::Types::ISO8601Date, required: false
    argument :limit, Integer, required: false, default_value: 50
  end

  field :sale, Types::SaleType, null: true do
    argument :id, ID, required: true
  end

  # Reports
  field :sales_report, Types::SalesReportType, null: false do
    argument :date_from, GraphQL::Types::ISO8601Date, required: true
    argument :date_to, GraphQL::Types::ISO8601Date, required: true
  end

  field :inventory_report, Types::InventoryReportType, null: false

  # Feature flags
  field :feature_flags, [String], null: false
  field :feature_flag_details, [Types::FeatureFlagType], null: false

  # Current user
  field :current_user, Types::UserType, null: true

  def products(category_id: nil, search: nil, low_stock: nil, active: true)
    products = Product.includes(:category, :supplier)
    products = products.where(active: active) if active != nil
    products = products.where(category_id: category_id) if category_id
    products = products.search(search) if search
    products = products.low_stock if low_stock
    products
  end

  def product(id:)
    Product.includes(:category, :supplier, :inventory_adjustments).find(id)
  end

  def low_stock_products(threshold: 10)
    Product.includes(:category, :supplier).low_stock(threshold)
  end

  def categories(parent_id: nil)
    categories = Category.includes(:parent, :children)
    categories = categories.where(parent_id: parent_id) if parent_id
    categories
  end

  def category(id:)
    Category.includes(:parent, :children, :products).find(id)
  end

  def suppliers
    Supplier.includes(:products)
  end

  def supplier(id:)
    Supplier.includes(:products).find(id)
  end

  def sales(user_id: nil, status: nil, date_from: nil, date_to: nil, limit: 50)
    sales = Sale.includes(:user, :sale_items => :product)
    sales = sales.where(user_id: user_id) if user_id
    sales = sales.where(status: status) if status
    sales = sales.where(created_at: date_from..date_to) if date_from && date_to
    sales.limit(limit).order(created_at: :desc)
  end

  def sale(id:)
    Sale.includes(:user, :sale_items => :product).find(id)
  end

  def sales_report(date_from:, date_to:)
    {
      date_from: date_from,
      date_to: date_to,
      total_sales: Sale.where(created_at: date_from..date_to).sum(:total_amount),
      total_items: SaleItem.joins(:sale).where(sales: { created_at: date_from..date_to }).sum(:quantity),
      total_transactions: Sale.where(created_at: date_from..date_to).count,
      average_sale: Sale.where(created_at: date_from..date_to).average(:total_amount) || 0
    }
  end

  def inventory_report
    {
      total_products: Product.count,
      low_stock_products: Product.low_stock.count,
      out_of_stock_products: Product.where(quantity: 0).count,
      total_inventory_value: Product.sum('quantity * cost')
    }
  end

  def feature_flags
    # Return enabled feature flags for the current user
    return [] unless context[:current_user]
    
    flags = []
    flags << 'new_checkout_ui' if Flipper.enabled?(:new_checkout_ui, context[:current_user])
    flags << 'digital_wallet_payments' if Flipper.enabled?(:digital_wallet_payments, context[:current_user])
    flags << 'advanced_reports' if Flipper.enabled?(:advanced_reports, context[:current_user])
    flags << 'real_time_notifications' if Flipper.enabled?(:real_time_notifications, context[:current_user])
    flags << 'inventory_alerts' if Flipper.enabled?(:inventory_alerts, context[:current_user])
    flags << 'bulk_operations' if Flipper.enabled?(:bulk_operations, context[:current_user])
    flags
  end

  def feature_flag_details
    return [] unless context[:current_user]
    
    flags = [
      :new_checkout_ui,
      :digital_wallet_payments,
      :advanced_reports,
      :real_time_notifications,
      :inventory_alerts,
      :bulk_operations
    ]
    
    flags.map do |flag|
      {
        name: flag.to_s,
        enabled: Flipper.enabled?(flag, context[:current_user]),
        percentage: Flipper[flag].percentage_of_time,
        groups: Flipper[flag].groups.map(&:name),
        actors: Flipper[flag].actors.map(&:flipper_id)
      }
    end
  end

  def current_user
    context[:current_user]
  end
end