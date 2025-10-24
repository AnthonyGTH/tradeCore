class InventoryAdjustment < ApplicationRecord
  validates :quantity_change, presence: true, numericality: { not_equal_to: 0 }
  validates :reason, presence: true, inclusion: { 
    in: %w[sale sale_cancellation stock_take damaged lost found purchase return] 
  }

  belongs_to :product
  belongs_to :user

  scope :positive, -> { where('quantity_change > 0') }
  scope :negative, -> { where('quantity_change < 0') }
  scope :recent, -> { order(created_at: :desc) }

  def positive?
    quantity_change > 0
  end

  def negative?
    quantity_change < 0
  end

  def description
    "#{reason.humanize}: #{quantity_change > 0 ? '+' : ''}#{quantity_change} units"
  end
end
