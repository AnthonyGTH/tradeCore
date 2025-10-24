class CreateSales < ActiveRecord::Migration[7.1]
  def change
    create_table :sales do |t|
      t.references :user, null: false, foreign_key: true
      t.decimal :total_amount, precision: 10, scale: 2, null: false
      t.decimal :tax_amount, precision: 10, scale: 2, default: 0
      t.decimal :discount_amount, precision: 10, scale: 2, default: 0
      t.string :payment_method, null: false
      t.string :status, null: false, default: 'completed'
      t.text :notes
      t.timestamps
    end

    add_index :sales, :user_id
    add_index :sales, :created_at
    add_index :sales, :status
    add_index :sales, :payment_method
  end
end
