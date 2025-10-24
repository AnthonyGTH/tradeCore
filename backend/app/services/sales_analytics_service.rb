class SalesAnalyticsService
  def self.daily_revenue(date_range)
    Rails.cache.fetch("daily_revenue_#{date_range.first}_#{date_range.last}", expires_in: 1.hour) do
      Sale.joins(:sale_items)
          .where(created_at: date_range)
          .group('DATE(sales.created_at)')
          .sum('sale_items.quantity * sale_items.unit_price')
    end
  end

  def self.monthly_sales_report(month, year)
    cache_key = "monthly_sales_#{year}_#{month}"
    
    Rails.cache.fetch(cache_key, expires_in: 2.hours) do
      start_date = Date.new(year, month, 1)
      end_date = start_date.end_of_month
      
      {
        total_sales: Sale.where(created_at: start_date..end_date).sum(:total_amount),
        total_transactions: Sale.where(created_at: start_date..end_date).count,
        average_sale: Sale.where(created_at: start_date..end_date).average(:total_amount) || 0,
        top_products: top_selling_products(start_date, end_date)
      }
    end
  end

  def self.top_selling_products(start_date, end_date)
    SaleItem.joins(:sale, :product)
            .where(sales: { created_at: start_date..end_date })
            .group('products.id, products.name')
            .sum(:quantity)
            .sort_by { |_, quantity| -quantity }
            .first(10)
  end

  def self.inventory_valuation
    Rails.cache.fetch("inventory_valuation", expires_in: 30.minutes) do
      Product.sum('quantity * cost')
    end
  end

  def self.low_stock_products(threshold = 10)
    Rails.cache.fetch("low_stock_products_#{threshold}", expires_in: 15.minutes) do
      Product.includes(:category, :supplier)
             .where('quantity <= ?', threshold)
             .order(:quantity)
    end
  end
end
