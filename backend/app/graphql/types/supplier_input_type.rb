class Types::SupplierInputType < Types::BaseInputObject
  argument :name, String, required: true
  argument :email, String, required: false
  argument :phone, String, required: false
  argument :address, String, required: false
  argument :contact_person, String, required: false
end
