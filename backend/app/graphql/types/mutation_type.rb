class Types::MutationType < Types::BaseObject
  # Product mutations
  field :create_product, Types::ProductType, null: false do
    argument :input, Types::ProductInputType, required: true
  end

  field :update_product, Types::ProductType, null: false do
    argument :id, ID, required: true
    argument :input, Types::ProductInputType, required: true
  end

  field :delete_product, Boolean, null: false do
    argument :id, ID, required: true
  end

  # Sale mutations
  field :create_sale, Types::SaleType, null: false do
    argument :input, Types::SaleInputType, required: true
  end

  field :complete_sale, Types::SaleType, null: false do
    argument :id, ID, required: true
  end

  field :cancel_sale, Types::SaleType, null: false do
    argument :id, ID, required: true
  end

  # Inventory mutations
  field :adjust_inventory, Types::InventoryAdjustmentType, null: false do
    argument :input, Types::InventoryAdjustmentInputType, required: true
  end

  # Category mutations
  field :create_category, Types::CategoryType, null: false do
    argument :input, Types::CategoryInputType, required: true
  end

  # Supplier mutations
  field :create_supplier, Types::SupplierType, null: false do
    argument :input, Types::SupplierInputType, required: true
  end

  def create_product(input:)
    Product.create!(input.to_h)
  end

  def update_product(id:, input:)
    product = Product.find(id)
    product.update!(input.to_h)
    product
  end

  def delete_product(id:)
    product = Product.find(id)
    product.destroy!
    true
  end

  def create_sale(input:)
    Sale.transaction do
      sale = Sale.create!(
        user: context[:current_user],
        total_amount: input[:total_amount],
        tax_amount: input[:tax_amount] || 0,
        discount_amount: input[:discount_amount] || 0,
        payment_method: input[:payment_method],
        status: 'pending'
      )

      input[:items].each do |item_data|
        sale.sale_items.create!(
          product_id: item_data[:product_id],
          quantity: item_data[:quantity],
          unit_price: item_data[:unit_price],
          subtotal: item_data[:quantity] * item_data[:unit_price]
        )
      end

      sale.complete!
      sale
    end
  end

  def complete_sale(id:)
    sale = Sale.find(id)
    sale.complete!
    sale
  end

  def cancel_sale(id:)
    sale = Sale.find(id)
    sale.cancel!
    sale
  end

  def adjust_inventory(input:)
    product = Product.find(input[:product_id])
    product.adjust_quantity!(
      input[:quantity_change],
      context[:current_user],
      input[:reason],
      input[:notes]
    )
    product.inventory_adjustments.last
  end

  def create_category(input:)
    Category.create!(input.to_h)
  end

  def create_supplier(input:)
    Supplier.create!(input.to_h)
  end
end
