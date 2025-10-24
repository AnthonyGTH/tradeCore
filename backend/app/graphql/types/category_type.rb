class Types::CategoryType < Types::BaseObject
  field :id, ID, null: false
  field :name, String, null: false
  field :description, String, null: true
  field :created_at, GraphQL::Types::ISO8601DateTime, null: false
  field :updated_at, GraphQL::Types::ISO8601DateTime, null: false

  # Computed fields
  field :root, Boolean, null: false
  field :subcategory, Boolean, null: false

  # Associations
  field :parent, Types::CategoryType, null: true
  field :children, [Types::CategoryType], null: false
  field :products, [Types::ProductType], null: false

  def root
    object.root?
  end

  def subcategory
    object.subcategory?
  end

  def parent
    Loaders::AssociationLoader.for(Category, :parent).load(object)
  end

  def children
    object.children.includes(:products)
  end

  def products
    object.products.includes(:supplier)
  end
end
