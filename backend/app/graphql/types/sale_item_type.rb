class Types::SaleItemType < Types::BaseObject
  field :id, ID, null: false
  field :quantity, Integer, null: false
  field :unit_price, Float, null: false
  field :subtotal, Float, null: false
  field :created_at, GraphQL::Types::ISO8601DateTime, null: false
  field :updated_at, GraphQL::Types::ISO8601DateTime, null: false

  # Associations
  field :sale, Types::SaleType, null: false
  field :product, Types::ProductType, null: false

  def sale
    Loaders::AssociationLoader.for(SaleItem, :sale).load(object)
  end

  def product
    Loaders::AssociationLoader.for(SaleItem, :product).load(object)
  end
end
