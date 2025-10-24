class Types::ProductInputType < Types::BaseInputObject
  argument :name, String, required: true
  argument :description, String, required: false
  argument :sku, String, required: true
  argument :price, Float, required: true
  argument :cost, Float, required: true
  argument :quantity, Integer, required: true
  argument :category_id, ID, required: true
  argument :supplier_id, ID, required: true
  argument :image_url, String, required: false
  argument :active, Boolean, required: false, default_value: true
end
