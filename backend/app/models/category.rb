class Category < ApplicationRecord
  validates :name, presence: true, uniqueness: true

  belongs_to :parent, class_name: 'Category', optional: true
  has_many :children, class_name: 'Category', foreign_key: 'parent_id', dependent: :destroy
  has_many :products, dependent: :destroy

  scope :root_categories, -> { where(parent_id: nil) }
  scope :subcategories, -> { where.not(parent_id: nil) }

  def root?
    parent_id.nil?
  end

  def subcategory?
    !root?
  end
end
