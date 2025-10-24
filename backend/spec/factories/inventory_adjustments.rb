FactoryBot.define do
  factory :inventory_adjustment do
    association :product
    association :user
    quantity_change { Faker::Number.between(from: -10, to: 10) }
    reason { 'stock_take' }
    notes { Faker::Lorem.sentence }

    trait :positive do
      quantity_change { Faker::Number.between(from: 1, to: 10) }
    end

    trait :negative do
      quantity_change { Faker::Number.between(from: -10, to: -1) }
    end
  end
end
