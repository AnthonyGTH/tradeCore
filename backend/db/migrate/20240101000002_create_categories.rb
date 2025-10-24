class CreateCategories < ActiveRecord::Migration[7.1]
  def change
    create_table :categories do |t|
      t.string :name, null: false
      t.text :description
      t.references :parent, null: true, foreign_key: { to_table: :categories }
      t.timestamps
    end

    add_index :categories, :name
    add_index :categories, :parent_id
  end
end
