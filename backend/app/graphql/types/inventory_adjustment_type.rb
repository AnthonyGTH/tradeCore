class Types::InventoryAdjustmentType < Types::BaseObject
  field :id, ID, null: false
  field :quantity_change, Integer, null: false
  field :reason, String, null: false
  field :notes, String, null: true
  field :created_at, GraphQL::Types::ISO8601DateTime, null: false
  field :updated_at, GraphQL::Types::ISO8601DateTime, null: false

  # Computed fields
  field :positive, Boolean, null: false
  field :negative, Boolean, null: false
  field :description, String, null: false

  # Associations
  field :product, Types::ProductType, null: false
  field :user, Types::UserType, null: false

  def positive
    object.positive?
  end

  def negative
    object.negative?
  end

  def description
    object.description
  end

  def product
    Loaders::AssociationLoader.for(InventoryAdjustment, :product).load(object)
  end

  def user
    Loaders::AssociationLoader.for(InventoryAdjustment, :user).load(object)
  end
end
