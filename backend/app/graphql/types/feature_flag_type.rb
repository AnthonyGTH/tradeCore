class Types::FeatureFlagType < Types::BaseObject
  field :name, String, null: false
  field :enabled, Boolean, null: false
  field :percentage, Float, null: true
  field :groups, [String], null: true
  field :actors, [String], null: true
end
