class Types::InventoryReportType < Types::BaseObject
  field :total_products, Integer, null: false
  field :low_stock_products, Integer, null: false
  field :out_of_stock_products, Integer, null: false
  field :total_inventory_value, Float, null: false
end
