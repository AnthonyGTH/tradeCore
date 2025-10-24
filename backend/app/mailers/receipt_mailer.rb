class ReceiptMailer < ApplicationMailer
  def receipt(sale)
    @sale = sale
    @sale_items = sale.sale_items.includes(:product)
    
    mail(
      to: 'customer@example.com', # In a real app, this would come from the sale
      subject: "Receipt for Sale ##{sale.id}"
    )
  end
end
