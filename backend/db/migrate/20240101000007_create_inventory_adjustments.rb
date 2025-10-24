class CreateInventoryAdjustments < ActiveRecord::Migration[7.1]
  def change
    create_table :inventory_adjustments do |t|
      t.references :product, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.integer :quantity_change, null: false
      t.string :reason, null: false
      t.text :notes
      t.timestamps
    end

    add_index :inventory_adjustments, :product_id
    add_index :inventory_adjustments, :user_id
    add_index :inventory_adjustments, :created_at
  end
end
