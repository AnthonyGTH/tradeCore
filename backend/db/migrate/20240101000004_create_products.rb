class CreateProducts < ActiveRecord::Migration[7.1]
  def change
    create_table :products do |t|
      t.string :name, null: false
      t.text :description
      t.string :sku, null: false, index: { unique: true }
      t.decimal :price, precision: 10, scale: 2, null: false
      t.decimal :cost, precision: 10, scale: 2, null: false
      t.integer :quantity, null: false, default: 0
      t.references :category, null: false, foreign_key: true
      t.references :supplier, null: false, foreign_key: true
      t.string :image_url
      t.boolean :active, default: true
      t.timestamps
    end

    add_index :products, :name
    add_index :products, :category_id
    add_index :products, :supplier_id
    add_index :products, :active
    add_index :products, :quantity
  end
end
