FactoryBot.define do
  factory :product do
    name { Faker::Commerce.product_name }
    description { Faker::Lorem.sentence }
    sku { Faker::Alphanumeric.alphanumeric(number: 10) }
    price { Faker::Commerce.price(range: 1.0..100.0) }
    cost { Faker::Commerce.price(range: 0.5..50.0) }
    quantity { Faker::Number.between(from: 0, to: 100) }
    active { true }
    association :category
    association :supplier

    trait :low_stock do
      quantity { 5 }
    end

    trait :out_of_stock do
      quantity { 0 }
    end
  end
end
