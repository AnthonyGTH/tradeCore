require 'rails_helper'

RSpec.describe LowStockAlertJob, type: :job do
  describe '#perform' do
    let(:product) { create(:product, :low_stock) }

    it 'sends alert for low stock product' do
      expect(LowStockMailer).to receive(:alert).with(product).and_return(double(deliver_now: true))
      
      described_class.perform_now(product.id)
    end

    it 'does not send alert for normal stock product' do
      normal_product = create(:product, quantity: 50)
      
      expect(LowStockMailer).not_to receive(:alert)
      
      described_class.perform_now(normal_product.id)
    end
  end
end
