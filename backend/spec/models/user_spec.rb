require 'rails_helper'

RSpec.describe User, type: :model do
  describe 'validations' do
    it { should validate_presence_of(:email) }
    it { should validate_presence_of(:role) }
    it { should validate_presence_of(:first_name) }
    it { should validate_presence_of(:last_name) }
    it { should validate_inclusion_of(:role).in_array(%w[admin manager cashier]) }
  end

  describe 'associations' do
    it { should have_many(:sales) }
    it { should have_many(:inventory_adjustments) }
  end

  describe 'methods' do
    let(:user) { create(:user, first_name: 'John', last_name: 'Doe') }

    it 'returns full name' do
      expect(user.full_name).to eq('John Doe')
    end

    it 'checks admin role' do
      admin_user = create(:user, :admin)
      expect(admin_user.admin?).to be true
      expect(user.admin?).to be false
    end

    it 'checks manager role' do
      manager_user = create(:user, :manager)
      expect(manager_user.manager?).to be true
      expect(user.manager?).to be false
    end

    it 'checks cashier role' do
      expect(user.cashier?).to be true
    end
  end
end
