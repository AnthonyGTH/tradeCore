require 'rails_helper'

RSpec.describe DailyReportJob, type: :job do
  describe '#perform' do
    let(:date) { Date.current }

    it 'generates daily report' do
      expect(DailyReportMailer).to receive(:daily_report).and_return(double(deliver_now: true))
      
      described_class.perform_now(date)
    end
  end
end
