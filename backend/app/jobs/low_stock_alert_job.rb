class LowStockAlertJob < ApplicationJob
  queue_as :default

  def perform(product_id)
    product = Product.find(product_id)
    return unless product.low_stock?

    # Send email to managers
    LowStockMailer.alert(product).deliver_now
    
    # Log the alert
    Rails.logger.info "Low stock alert sent for product: #{product.name} (SKU: #{product.sku})"
  end
end
