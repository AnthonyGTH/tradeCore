FactoryBot.define do
  factory :sale_item do
    association :sale
    association :product
    quantity { Faker::Number.between(from: 1, to: 10) }
    unit_price { Faker::Commerce.price(range: 1.0..50.0) }
    subtotal { quantity * unit_price }
  end
end
