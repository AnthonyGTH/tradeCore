FactoryBot.define do
  factory :sale do
    association :user
    total_amount { Faker::Commerce.price(range: 10.0..500.0) }
    tax_amount { 0 }
    discount_amount { 0 }
    payment_method { 'cash' }
    status { 'completed' }

    trait :pending do
      status { 'pending' }
    end

    trait :cancelled do
      status { 'cancelled' }
    end

    trait :with_items do
      after(:create) do |sale|
        create_list(:sale_item, 3, sale: sale)
      end
    end
  end
end
