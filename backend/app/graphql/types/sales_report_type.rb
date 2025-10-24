class Types::SalesReportType < Types::BaseObject
  field :date_from, GraphQL::Types::ISO8601Date, null: false
  field :date_to, GraphQL::Types::ISO8601Date, null: false
  field :total_sales, Float, null: false
  field :total_items, Integer, null: false
  field :total_transactions, Integer, null: false
  field :average_sale, Float, null: false
end
