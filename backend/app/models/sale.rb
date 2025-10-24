class Sale < ApplicationRecord
  include Cacheable

  validates :total_amount, presence: true, numericality: { greater_than: 0 }
  validates :tax_amount, presence: true, numericality: { greater_than_or_equal_to: 0 }
  validates :discount_amount, presence: true, numericality: { greater_than_or_equal_to: 0 }
  validates :payment_method, presence: true, inclusion: { in: %w[cash card digital_wallet other] }
  validates :status, presence: true, inclusion: { in: %w[pending completed cancelled] }

  belongs_to :user
  has_many :sale_items, dependent: :destroy
  has_many :products, through: :sale_items

  scope :completed, -> { where(status: 'completed') }
  scope :pending, -> { where(status: 'pending') }
  scope :cancelled, -> { where(status: 'cancelled') }
  scope :today, -> { where(created_at: Date.current.all_day) }
  scope :this_week, -> { where(created_at: Date.current.beginning_of_week..Date.current.end_of_week) }
  scope :this_month, -> { where(created_at: Date.current.beginning_of_month..Date.current.end_of_month) }

  def subtotal
    total_amount - tax_amount + discount_amount
  end

  def item_count
    sale_items.sum(:quantity)
  end

  def complete!
    transaction do
      update!(status: 'completed')
      process_inventory_deduction
      send_receipt_email
    end
  end

  def cancel!
    transaction do
      update!(status: 'cancelled')
      restore_inventory
    end
  end

  private

  def process_inventory_deduction
    sale_items.each do |item|
      item.product.adjust_quantity!(
        -item.quantity,
        user,
        'sale',
        "Sale ##{id}"
      )
    end
  end

  def restore_inventory
    sale_items.each do |item|
      item.product.adjust_quantity!(
        item.quantity,
        user,
        'sale_cancellation',
        "Cancelled Sale ##{id}"
      )
    end
  end

  def send_receipt_email
    ReceiptEmailJob.perform_later(id)
  end
end