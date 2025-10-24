class Types::SaleInputType < Types::BaseInputObject
  argument :total_amount, Float, required: true
  argument :tax_amount, Float, required: false, default_value: 0
  argument :discount_amount, Float, required: false, default_value: 0
  argument :payment_method, String, required: true
  argument :notes, String, required: false
  argument :items, [Types::SaleItemInputType], required: true
end
