class LowStockMailer < ApplicationMailer
  def alert(product)
    @product = product
    @supplier = product.supplier
    
    mail(
      to: 'managers@tradecore.com',
      subject: "Low Stock Alert: #{product.name}"
    )
  end
end
