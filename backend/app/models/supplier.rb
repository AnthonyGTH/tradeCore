class Supplier < ApplicationRecord
  validates :name, presence: true, uniqueness: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }, allow_blank: true

  has_many :products, dependent: :destroy

  scope :active, -> { where(active: true) }

  def contact_info
    [email, phone].compact.join(' - ')
  end
end
