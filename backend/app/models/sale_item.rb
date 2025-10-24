class SaleItem < ApplicationRecord
  validates :quantity, presence: true, numericality: { greater_than: 0 }
  validates :unit_price, presence: true, numericality: { greater_than: 0 }
  validates :subtotal, presence: true, numericality: { greater_than: 0 }

  belongs_to :sale
  belongs_to :product

  before_validation :calculate_subtotal

  def calculate_subtotal
    self.subtotal = quantity * unit_price if quantity && unit_price
  end
end
