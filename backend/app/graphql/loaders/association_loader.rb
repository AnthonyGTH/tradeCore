class Loaders::AssociationLoader < GraphQL::Batch::Loader
  def initialize(model, association_name)
    @model = model
    @association_name = association_name
  end

  def perform(records)
    preloader = ActiveRecord::Associations::Preloader.new(
      records: records,
      associations: @association_name
    )
    preloader.call

    records.each { |record| fulfill(record, record.public_send(@association_name)) }
  end
end
