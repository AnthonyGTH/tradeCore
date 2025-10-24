class DailyReportMailer < ApplicationMailer
  def daily_report(sales_data, low_stock_products)
    @sales_data = sales_data
    @low_stock_products = low_stock_products
    
    mail(
      to: 'managers@tradecore.com',
      subject: "Daily Report - #{sales_data[:date]}"
    )
  end
end
