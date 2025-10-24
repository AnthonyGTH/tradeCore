class Types::ProductType < Types::BaseObject
  field :id, ID, null: false
  field :name, String, null: false
  field :description, String, null: true
  field :sku, String, null: false
  field :price, Float, null: false
  field :cost, Float, null: false
  field :quantity, Integer, null: false
  field :image_url, String, null: true
  field :active, Boolean, null: false
  field :created_at, GraphQL::Types::ISO8601DateTime, null: false
  field :updated_at, GraphQL::Types::ISO8601DateTime, null: false

  # Computed fields
  field :low_stock, Boolean, null: false
  field :in_stock, Boolean, null: false
  field :profit_margin, Float, null: false
  field :total_sales, Integer, null: false
  field :revenue, Float, null: false

  # Associations
  field :category, Types::CategoryType, null: false
  field :supplier, Types::SupplierType, null: false
  field :sale_items, [Types::SaleItemType], null: false
  field :inventory_adjustments, [Types::InventoryAdjustmentType], null: false

  def low_stock
    object.low_stock?
  end

  def in_stock
    object.in_stock?
  end

  def profit_margin
    object.profit_margin
  end

  def total_sales
    object.total_sales
  end

  def revenue
    object.revenue
  end

  def category
    Loaders::AssociationLoader.for(Product, :category).load(object)
  end

  def supplier
    Loaders::AssociationLoader.for(Product, :supplier).load(object)
  end

  def sale_items
    object.sale_items.includes(:sale)
  end

  def inventory_adjustments
    object.inventory_adjustments.includes(:user).recent
  end
end
