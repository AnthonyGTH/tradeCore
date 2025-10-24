module Cacheable
  extend ActiveSupport::Concern

  included do
    after_create :invalidate_related_caches
    after_update :invalidate_related_caches
    after_destroy :invalidate_related_caches
  end

  private

  def invalidate_related_caches
    case self
    when Product
      CacheInvalidationService.invalidate_product_caches(id)
    when Sale
      CacheInvalidationService.invalidate_sales_caches
    when InventoryAdjustment
      CacheInvalidationService.invalidate_inventory_caches
    end
  end
end
