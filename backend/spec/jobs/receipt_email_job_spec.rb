require 'rails_helper'

RSpec.describe ReceiptEmailJob, type: :job do
  describe '#perform' do
    let(:sale) { create(:sale) }

    it 'processes receipt email' do
      expect { described_class.perform_now(sale.id) }.not_to raise_error
    end
  end
end
