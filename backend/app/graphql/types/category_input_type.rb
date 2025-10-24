class Types::CategoryInputType < Types::BaseInputObject
  argument :name, String, required: true
  argument :description, String, required: false
  argument :parent_id, ID, required: false
end
