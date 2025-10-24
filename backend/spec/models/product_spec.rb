require 'rails_helper'

RSpec.describe Product, type: :model do
  describe 'validations' do
    it { should validate_presence_of(:name) }
    it { should validate_presence_of(:sku) }
    it { should validate_presence_of(:price) }
    it { should validate_presence_of(:cost) }
    it { should validate_presence_of(:quantity) }
    it { should validate_numericality_of(:price).is_greater_than(0) }
    it { should validate_numericality_of(:cost).is_greater_than_or_equal_to(0) }
    it { should validate_numericality_of(:quantity).is_greater_than_or_equal_to(0) }
  end

  describe 'associations' do
    it { should belong_to(:category) }
    it { should belong_to(:supplier) }
    it { should have_many(:sale_items) }
    it { should have_many(:sales).through(:sale_items) }
    it { should have_many(:inventory_adjustments) }
  end

  describe 'scopes' do
    let!(:active_product) { create(:product, active: true) }
    let!(:inactive_product) { create(:product, active: false) }
    let!(:low_stock_product) { create(:product, :low_stock) }

    it 'filters active products' do
      expect(Product.active).to include(active_product)
      expect(Product.active).not_to include(inactive_product)
    end

    it 'filters low stock products' do
      expect(Product.low_stock).to include(low_stock_product)
      expect(Product.low_stock).not_to include(active_product)
    end
  end

  describe 'methods' do
    let(:product) { create(:product, quantity: 5, price: 10.0, cost: 5.0) }

    it 'checks low stock status' do
      expect(product.low_stock?).to be true
      expect(product.low_stock?(20)).to be false
    end

    it 'checks in stock status' do
      expect(product.in_stock?).to be true
      
      out_of_stock_product = create(:product, :out_of_stock)
      expect(out_of_stock_product.in_stock?).to be false
    end

    it 'calculates profit margin' do
      expect(product.profit_margin).to eq(100.0)
    end

    it 'adjusts quantity' do
      user = create(:user)
      expect {
        product.adjust_quantity!(10, user, 'stock_take', 'Initial stock')
      }.to change { product.quantity }.by(10)
        .and change { product.inventory_adjustments.count }.by(1)
    end
  end
end
