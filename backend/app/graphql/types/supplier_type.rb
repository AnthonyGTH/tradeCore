class Types::SupplierType < Types::BaseObject
  field :id, ID, null: false
  field :name, String, null: false
  field :email, String, null: true
  field :phone, String, null: true
  field :address, String, null: true
  field :contact_person, String, null: true
  field :created_at, GraphQL::Types::ISO8601DateTime, null: false
  field :updated_at, GraphQL::Types::ISO8601DateTime, null: false

  # Computed fields
  field :contact_info, String, null: true

  # Associations
  field :products, [Types::ProductType], null: false

  def contact_info
    object.contact_info
  end

  def products
    object.products.includes(:category)
  end
end
