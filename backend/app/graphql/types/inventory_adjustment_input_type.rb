class Types::InventoryAdjustmentInputType < Types::BaseInputObject
  argument :product_id, ID, required: true
  argument :quantity_change, Integer, required: true
  argument :reason, String, required: true
  argument :notes, String, required: false
end
