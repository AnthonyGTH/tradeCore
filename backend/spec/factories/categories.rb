FactoryBot.define do
  factory :category do
    name { Faker::Commerce.department }
    description { Faker::Lorem.sentence }

    trait :with_parent do
      association :parent, factory: :category
    end
  end
end
