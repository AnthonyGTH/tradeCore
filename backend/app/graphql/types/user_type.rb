class Types::UserType < Types::BaseObject
  field :id, ID, null: false
  field :email, String, null: false
  field :role, String, null: false
  field :first_name, String, null: true
  field :last_name, String, null: true
  field :full_name, String, null: false
  field :created_at, GraphQL::Types::ISO8601DateTime, null: false
  field :updated_at, GraphQL::Types::ISO8601DateTime, null: false

  # Associations
  field :sales, [Types::SaleType], null: false
  field :inventory_adjustments, [Types::InventoryAdjustmentType], null: false

  def full_name
    "#{object.first_name} #{object.last_name}"
  end

  def sales
    object.sales.includes(:sale_items => :product)
  end

  def inventory_adjustments
    object.inventory_adjustments.includes(:product)
  end
end
