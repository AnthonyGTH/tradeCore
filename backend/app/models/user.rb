class User < ApplicationRecord
  has_secure_password

  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :role, presence: true, inclusion: { in: %w[admin manager cashier] }
  validates :first_name, presence: true
  validates :last_name, presence: true

  has_many :sales, dependent: :destroy
  has_many :inventory_adjustments, dependent: :destroy

  enum role: {
    admin: 'admin',
    manager: 'manager',
    cashier: 'cashier'
  }

  def full_name
    "#{first_name} #{last_name}"
  end

  def admin?
    role == 'admin'
  end

  def manager?
    role == 'manager'
  end

  def cashier?
    role == 'cashier'
  end
end
