class Types::SaleType < Types::BaseObject
  field :id, ID, null: false
  field :total_amount, Float, null: false
  field :tax_amount, Float, null: false
  field :discount_amount, Float, null: false
  field :payment_method, String, null: false
  field :status, String, null: false
  field :notes, String, null: true
  field :created_at, GraphQL::Types::ISO8601DateTime, null: false
  field :updated_at, GraphQL::Types::ISO8601DateTime, null: false

  # Computed fields
  field :subtotal, Float, null: false
  field :item_count, Integer, null: false

  # Associations
  field :user, Types::UserType, null: false
  field :sale_items, [Types::SaleItemType], null: false
  field :products, [Types::ProductType], null: false

  def subtotal
    object.subtotal
  end

  def item_count
    object.item_count
  end

  def user
    Loaders::AssociationLoader.for(Sale, :user).load(object)
  end

  def sale_items
    object.sale_items.includes(:product)
  end

  def products
    object.products.includes(:category, :supplier)
  end
end
