require 'rails_helper'

RSpec.describe Sale, type: :model do
  describe 'validations' do
    it { should validate_presence_of(:total_amount) }
    it { should validate_presence_of(:tax_amount) }
    it { should validate_presence_of(:discount_amount) }
    it { should validate_presence_of(:payment_method) }
    it { should validate_presence_of(:status) }
    it { should validate_numericality_of(:total_amount).is_greater_than(0) }
    it { should validate_numericality_of(:tax_amount).is_greater_than_or_equal_to(0) }
    it { should validate_numericality_of(:discount_amount).is_greater_than_or_equal_to(0) }
    it { should validate_inclusion_of(:payment_method).in_array(%w[cash card digital_wallet other]) }
    it { should validate_inclusion_of(:status).in_array(%w[pending completed cancelled]) }
  end

  describe 'associations' do
    it { should belong_to(:user) }
    it { should have_many(:sale_items) }
    it { should have_many(:products).through(:sale_items) }
  end

  describe 'scopes' do
    let!(:completed_sale) { create(:sale, status: 'completed') }
    let!(:pending_sale) { create(:sale, :pending) }
    let!(:cancelled_sale) { create(:sale, :cancelled) }

    it 'filters by status' do
      expect(Sale.completed).to include(completed_sale)
      expect(Sale.pending).to include(pending_sale)
      expect(Sale.cancelled).to include(cancelled_sale)
    end
  end

  describe 'methods' do
    let(:sale) { create(:sale, total_amount: 100.0, tax_amount: 10.0, discount_amount: 5.0) }

    it 'calculates subtotal' do
      expect(sale.subtotal).to eq(95.0)
    end

    it 'calculates item count' do
      sale_with_items = create(:sale, :with_items)
      expect(sale_with_items.item_count).to be > 0
    end

    it 'completes sale' do
      expect { sale.complete! }.to change { sale.status }.to('completed')
    end

    it 'cancels sale' do
      expect { sale.cancel! }.to change { sale.status }.to('cancelled')
    end
  end
end
