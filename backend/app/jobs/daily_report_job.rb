class DailyReportJob < ApplicationJob
  queue_as :reports

  def perform(date = Date.current)
    # Generate daily sales report
    sales_data = {
      date: date,
      total_sales: Sale.where(created_at: date.all_day).sum(:total_amount),
      total_transactions: Sale.where(created_at: date.all_day).count,
      total_items_sold: SaleItem.joins(:sale).where(sales: { created_at: date.all_day }).sum(:quantity)
    }

    # Generate low stock report
    low_stock_products = Product.low_stock.includes(:category, :supplier)
    
    # Send report to managers
    DailyReportMailer.daily_report(sales_data, low_stock_products).deliver_now
    
    Rails.logger.info "Daily report generated for #{date}"
  end
end
