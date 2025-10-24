class Product < ApplicationRecord
  include Cacheable

  validates :name, presence: true
  validates :sku, presence: true, uniqueness: true
  validates :price, presence: true, numericality: { greater_than: 0 }
  validates :cost, presence: true, numericality: { greater_than_or_equal_to: 0 }
  validates :quantity, presence: true, numericality: { greater_than_or_equal_to: 0 }

  belongs_to :category
  belongs_to :supplier
  has_many :sale_items, dependent: :destroy
  has_many :sales, through: :sale_items
  has_many :inventory_adjustments, dependent: :destroy

  scope :active, -> { where(active: true) }
  scope :low_stock, ->(threshold = 10) { where('quantity <= ?', threshold) }
  scope :search, ->(term) { where('name ILIKE ? OR sku ILIKE ?', "%#{term}%", "%#{term}%") }

  def low_stock?(threshold = 10)
    quantity <= threshold
  end

  def in_stock?
    quantity > 0
  end

  def profit_margin
    return 0 if cost.zero?
    ((price - cost) / cost * 100).round(2)
  end

  def total_sales
    sale_items.sum(:quantity)
  end

  def revenue
    sale_items.sum(:subtotal)
  end

  def adjust_quantity!(change, user, reason, notes = nil)
    transaction do
      self.quantity += change
      save!

      inventory_adjustments.create!(
        user: user,
        quantity_change: change,
        reason: reason,
        notes: notes
      )

      # Trigger low stock alert if needed
      if low_stock? && change < 0
        LowStockAlertJob.perform_later(id)
      end
    end
  end

  # Cached methods
  def cached_category
    Rails.cache.fetch("product_#{id}_category", expires_in: 1.hour) do
      category
    end
  end

  def cached_supplier
    Rails.cache.fetch("product_#{id}_supplier", expires_in: 1.hour) do
      supplier
    end
  end
end