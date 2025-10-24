# This file should contain all the record creation needed to seed the database with its default values.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

# Create admin user
admin_user = User.create!(
  email: 'admin@tradecore.com',
  password: 'password123',
  password_confirmation: 'password123',
  first_name: 'Admin',
  last_name: 'User',
  role: 'admin'
)

# Create manager user
manager_user = User.create!(
  email: 'manager@tradecore.com',
  password: 'password123',
  password_confirmation: 'password123',
  first_name: 'Manager',
  last_name: 'User',
  role: 'manager'
)

# Create cashier user
cashier_user = User.create!(
  email: 'cashier@tradecore.com',
  password: 'password123',
  password_confirmation: 'password123',
  first_name: 'Cashier',
  last_name: 'User',
  role: 'cashier'
)

# Create categories
electronics = Category.create!(name: 'Electronics', description: 'Electronic devices and accessories')
clothing = Category.create!(name: 'Clothing', description: 'Apparel and fashion items')
books = Category.create!(name: 'Books', description: 'Books and educational materials')

# Create subcategories
smartphones = Category.create!(name: 'Smartphones', description: 'Mobile phones', parent: electronics)
laptops = Category.create!(name: 'Laptops', description: 'Portable computers', parent: electronics)
mens_clothing = Category.create!(name: 'Men\'s Clothing', description: 'Men\'s apparel', parent: clothing)
womens_clothing = Category.create!(name: 'Women\'s Clothing', description: 'Women\'s apparel', parent: clothing)

# Create suppliers
tech_supplier = Supplier.create!(
  name: 'Tech Solutions Inc.',
  email: 'orders@techsolutions.com',
  phone: '+1-555-0123',
  address: '123 Tech Street, Silicon Valley, CA 94000',
  contact_person: 'John Smith'
)

fashion_supplier = Supplier.create!(
  name: 'Fashion Forward Ltd.',
  email: 'orders@fashionforward.com',
  phone: '+1-555-0456',
  address: '456 Fashion Ave, New York, NY 10001',
  contact_person: 'Jane Doe'
)

book_supplier = Supplier.create!(
  name: 'Book Distributors Co.',
  email: 'orders@bookdistributors.com',
  phone: '+1-555-0789',
  address: '789 Book Lane, Boston, MA 02101',
  contact_person: 'Bob Johnson'
)

# Create products
Product.create!([
  {
    name: 'iPhone 15 Pro',
    description: 'Latest Apple smartphone with advanced features',
    sku: 'IPH15PRO-128',
    price: 999.99,
    cost: 800.00,
    quantity: 25,
    category: smartphones,
    supplier: tech_supplier,
    active: true
  },
  {
    name: 'MacBook Pro 16"',
    description: 'High-performance laptop for professionals',
    sku: 'MBP16-M3',
    price: 2499.99,
    cost: 2000.00,
    quantity: 10,
    category: laptops,
    supplier: tech_supplier,
    active: true
  },
  {
    name: 'Men\'s Cotton T-Shirt',
    description: 'Comfortable cotton t-shirt for everyday wear',
    sku: 'TSHIRT-M-BLK',
    price: 19.99,
    cost: 12.00,
    quantity: 50,
    category: mens_clothing,
    supplier: fashion_supplier,
    active: true
  },
  {
    name: 'Women\'s Summer Dress',
    description: 'Light and breezy summer dress',
    sku: 'DRESS-W-SUM',
    price: 49.99,
    cost: 30.00,
    quantity: 30,
    category: womens_clothing,
    supplier: fashion_supplier,
    active: true
  },
  {
    name: 'Programming Fundamentals',
    description: 'Comprehensive guide to programming basics',
    sku: 'BOOK-PROG-001',
    price: 39.99,
    cost: 25.00,
    quantity: 100,
    category: books,
    supplier: book_supplier,
    active: true
  },
  {
    name: 'Low Stock Item',
    description: 'This item is running low on stock',
    sku: 'LOW-STOCK-001',
    price: 15.99,
    cost: 10.00,
    quantity: 3,
    category: electronics,
    supplier: tech_supplier,
    active: true
  }
])

puts "Seeding completed successfully!"
puts "Created users:"
puts "- Admin: admin@tradecore.com / password123"
puts "- Manager: manager@tradecore.com / password123"
puts "- Cashier: cashier@tradecore.com / password123"
puts ""
puts "Created #{Category.count} categories"
puts "Created #{Supplier.count} suppliers"
puts "Created #{Product.count} products"
