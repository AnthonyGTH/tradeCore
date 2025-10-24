class CreateSuppliers < ActiveRecord::Migration[7.1]
  def change
    create_table :suppliers do |t|
      t.string :name, null: false
      t.string :email
      t.string :phone
      t.text :address
      t.string :contact_person
      t.timestamps
    end

    add_index :suppliers, :name
    add_index :suppliers, :email
  end
end
