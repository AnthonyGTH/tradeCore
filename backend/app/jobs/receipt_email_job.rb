class ReceiptEmailJob < ApplicationJob
  queue_as :default

  def perform(sale_id)
    sale = Sale.find(sale_id)
    
    # Send receipt email to customer (if email is available)
    # For now, we'll just log it
    Rails.logger.info "Receipt email sent for sale: #{sale.id}"
    
    # In a real application, you would:
    # ReceiptMailer.receipt(sale).deliver_now
  end
end
