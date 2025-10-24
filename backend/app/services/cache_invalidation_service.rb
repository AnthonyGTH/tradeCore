class CacheInvalidationService
  def self.invalidate_product_caches(product_id)
    # Invalidate product-specific caches
    Rails.cache.delete_matched("*product_#{product_id}*")
    Rails.cache.delete_matched("*products_*")
    Rails.cache.delete_matched("*low_stock_*")
    Rails.cache.delete_matched("*inventory_*")
  end

  def self.invalidate_sales_caches
    # Invalidate sales-related caches
    Rails.cache.delete_matched("*sales_*")
    Rails.cache.delete_matched("*daily_revenue_*")
    Rails.cache.delete_matched("*monthly_sales_*")
  end

  def self.invalidate_inventory_caches
    # Invalidate inventory-related caches
    Rails.cache.delete_matched("*inventory_*")
    Rails.cache.delete_matched("*low_stock_*")
    Rails.cache.delete_matched("*products_*")
  end

  def self.invalidate_all_caches
    Rails.cache.clear
  end
end
