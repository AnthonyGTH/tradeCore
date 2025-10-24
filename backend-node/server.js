const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');
const Redis = require('redis');
const Bull = require('bull');

// Initialize Express
const app = express();
app.use(cors());
app.use(express.json());

// Initialize Redis
const redis = Redis.createClient();
redis.connect();

// Initialize Database (SQLite for simplicity)
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

// Define Models
const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'manager', 'cashier'), defaultValue: 'cashier' },
  name: { type: DataTypes.STRING, allowNull: false }
});

const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false }
});

const Supplier = sequelize.define('Supplier', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING },
  phone: { type: DataTypes.STRING }
});

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  sku: { type: DataTypes.STRING, unique: true },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  cost: { type: DataTypes.DECIMAL(10, 2) },
  quantity: { type: DataTypes.INTEGER, defaultValue: 0 },
  categoryId: { type: DataTypes.INTEGER, references: { model: Category, key: 'id' } },
  supplierId: { type: DataTypes.INTEGER, references: { model: Supplier, key: 'id' } }
});

const Sale = sequelize.define('Sale', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  totalAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  taxAmount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  discountAmount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  paymentMethod: { type: DataTypes.ENUM('cash', 'card', 'other'), allowNull: false },
  status: { type: DataTypes.ENUM('pending', 'completed', 'cancelled'), defaultValue: 'completed' },
  userId: { type: DataTypes.INTEGER, references: { model: User, key: 'id' } }
});

const SaleItem = sequelize.define('SaleItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  unitPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  saleId: { type: DataTypes.INTEGER, references: { model: Sale, key: 'id' } },
  productId: { type: DataTypes.INTEGER, references: { model: Product, key: 'id' } }
});

const InventoryAdjustment = sequelize.define('InventoryAdjustment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  quantityChange: { type: DataTypes.INTEGER, allowNull: false },
  reason: { type: DataTypes.STRING, allowNull: false },
  notes: { type: DataTypes.TEXT },
  productId: { type: DataTypes.INTEGER, references: { model: Product, key: 'id' } },
  userId: { type: DataTypes.INTEGER, references: { model: User, key: 'id' } }
});

// Define Associations
User.hasMany(Sale);
Sale.belongsTo(User);
Sale.hasMany(SaleItem);
SaleItem.belongsTo(Sale);
SaleItem.belongsTo(Product);
Product.belongsTo(Category);
Product.belongsTo(Supplier);
Product.hasMany(InventoryAdjustment);
InventoryAdjustment.belongsTo(Product);
InventoryAdjustment.belongsTo(User);

// GraphQL Schema
const typeDefs = `
  type User {
    id: ID!
    email: String!
    name: String!
    role: String!
  }

  type Product {
    id: ID!
    name: String!
    description: String
    sku: String
    price: Float!
    cost: Float
    quantity: Int!
    category: Category
    supplier: Supplier
  }

  type Category {
    id: ID!
    name: String!
    products: [Product]
  }

  type Supplier {
    id: ID!
    name: String!
    email: String
    phone: String
    products: [Product]
  }

  type SaleItem {
    id: ID!
    quantity: Int!
    unitPrice: Float!
    subtotal: Float!
    product: Product!
  }

  type Sale {
    id: ID!
    totalAmount: Float!
    taxAmount: Float!
    discountAmount: Float!
    paymentMethod: String!
    status: String!
    user: User!
    saleItems: [SaleItem!]!
    createdAt: String!
  }

  type InventoryAdjustment {
    id: ID!
    quantityChange: Int!
    reason: String!
    notes: String
    product: Product!
    user: User!
    createdAt: String!
  }

  type Query {
    products: [Product!]!
    product(id: ID!): Product
    categories: [Category!]!
    suppliers: [Supplier!]!
    sales: [Sale!]!
    sale(id: ID!): Sale
    lowStockProducts: [Product!]!
    salesReport(startDate: String, endDate: String): SalesReport!
  }

  type SalesReport {
    totalSales: Float!
    totalTransactions: Int!
    averageSale: Float!
    topProducts: [ProductSales!]!
  }

  type ProductSales {
    product: Product!
    quantitySold: Int!
    revenue: Float!
  }

  type Mutation {
    login(email: String!, password: String!): AuthPayload!
    createSale(input: SaleInput!): Sale!
    updateProduct(id: ID!, input: ProductInput!): Product!
    adjustInventory(productId: ID!, quantityChange: Int!, reason: String!, notes: String): InventoryAdjustment!
    createProduct(input: ProductInput!): Product!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input SaleInput {
    saleItems: [SaleItemInput!]!
    paymentMethod: String!
    discountAmount: Float
  }

  input SaleItemInput {
    productId: ID!
    quantity: Int!
    unitPrice: Float!
  }

  input ProductInput {
    name: String!
    description: String
    sku: String
    price: Float!
    cost: Float
    quantity: Int
    categoryId: ID
    supplierId: ID
  }
`;

// Resolvers
const resolvers = {
  Query: {
    products: async () => {
      return await Product.findAll({
        include: [Category, Supplier]
      });
    },
    product: async (_, { id }) => {
      return await Product.findByPk(id, {
        include: [Category, Supplier]
      });
    },
    categories: async () => {
      return await Category.findAll();
    },
    suppliers: async () => {
      return await Supplier.findAll();
    },
    sales: async () => {
      return await Sale.findAll({
        include: [
          { model: User },
          { 
            model: SaleItem, 
            include: [Product] 
          }
        ],
        order: [['createdAt', 'DESC']]
      });
    },
    sale: async (_, { id }) => {
      return await Sale.findByPk(id, {
        include: [
          { model: User },
          { 
            model: SaleItem, 
            include: [Product] 
          }
        ]
      });
    },
    lowStockProducts: async () => {
      return await Product.findAll({
        where: {
          quantity: {
            [sequelize.Sequelize.Op.lt]: 10
          }
        },
        include: [Category, Supplier]
      });
    },
    salesReport: async (_, { startDate, endDate }) => {
      const whereClause = {};
      if (startDate && endDate) {
        whereClause.createdAt = {
          [sequelize.Sequelize.Op.between]: [new Date(startDate), new Date(endDate)]
        };
      }

      const sales = await Sale.findAll({
        where: whereClause,
        include: [{ model: SaleItem, include: [Product] }]
      });

      const totalSales = sales.reduce((sum, sale) => sum + parseFloat(sale.totalAmount), 0);
      const totalTransactions = sales.length;
      const averageSale = totalTransactions > 0 ? totalSales / totalTransactions : 0;

      // Calculate top products
      const productSales = {};
      sales.forEach(sale => {
        sale.saleItems.forEach(item => {
          const productId = item.productId;
          if (!productSales[productId]) {
            productSales[productId] = {
              product: item.product,
              quantitySold: 0,
              revenue: 0
            };
          }
          productSales[productId].quantitySold += item.quantity;
          productSales[productId].revenue += parseFloat(item.subtotal);
        });
      });

      const topProducts = Object.values(productSales)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

      return {
        totalSales,
        totalTransactions,
        averageSale,
        topProducts
      };
    }
  },

  Mutation: {
    login: async (_, { email, password }) => {
      const user = await User.findOne({ where: { email } });
      if (!user || !await bcrypt.compare(password, user.password)) {
        throw new Error('Invalid credentials');
      }

      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '24h' }
      );

      return { token, user };
    },

    createSale: async (_, { input }, context) => {
      if (!context.user) {
        throw new Error('Authentication required');
      }

      const { saleItems, paymentMethod, discountAmount = 0 } = input;

      // Calculate totals
      let subtotal = 0;
      const processedItems = [];

      for (const item of saleItems) {
        const product = await Product.findByPk(item.productId);
        if (!product) {
          throw new Error(`Product with id ${item.productId} not found`);
        }

        if (product.quantity < item.quantity) {
          throw new Error(`Insufficient stock for ${product.name}`);
        }

        const itemSubtotal = item.quantity * item.unitPrice;
        subtotal += itemSubtotal;

        processedItems.push({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          subtotal: itemSubtotal
        });

        // Update product quantity
        await product.update({
          quantity: product.quantity - item.quantity
        });
      }

      const taxAmount = subtotal * 0.1; // 10% tax
      const totalAmount = subtotal + taxAmount - discountAmount;

      // Create sale
      const sale = await Sale.create({
        totalAmount,
        taxAmount,
        discountAmount,
        paymentMethod,
        status: 'completed',
        userId: context.user.userId
      });

      // Create sale items
      for (const item of processedItems) {
        await SaleItem.create({
          ...item,
          saleId: sale.id
        });
      }

      return await Sale.findByPk(sale.id, {
        include: [
          { model: User },
          { 
            model: SaleItem, 
            include: [Product] 
          }
        ]
      });
    },

    updateProduct: async (_, { id, input }, context) => {
      if (!context.user) {
        throw new Error('Authentication required');
      }

      const product = await Product.findByPk(id);
      if (!product) {
        throw new Error('Product not found');
      }

      await product.update(input);
      return await Product.findByPk(id, {
        include: [Category, Supplier]
      });
    },

    adjustInventory: async (_, { productId, quantityChange, reason, notes }, context) => {
      if (!context.user) {
        throw new Error('Authentication required');
      }

      const product = await Product.findByPk(productId);
      if (!product) {
        throw new Error('Product not found');
      }

      // Create adjustment record
      const adjustment = await InventoryAdjustment.create({
        productId,
        quantityChange,
        reason,
        notes,
        userId: context.user.userId
      });

      // Update product quantity
      await product.update({
        quantity: product.quantity + quantityChange
      });

      return await InventoryAdjustment.findByPk(adjustment.id, {
        include: [Product, User]
      });
    },

    createProduct: async (_, { input }, context) => {
      if (!context.user) {
        throw new Error('Authentication required');
      }

      const product = await Product.create(input);
      return await Product.findByPk(product.id, {
        include: [Category, Supplier]
      });
    }
  }
};

// Authentication middleware
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
  } catch (err) {
    // Token is invalid, but we don't throw error to allow unauthenticated queries
  }
  next();
};

// Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => {
    return { user: req.user };
  }
});

// Start server
async function startServer() {
  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  // Initialize database
  await sequelize.sync({ force: true });

  // Seed data
  const adminUser = await User.create({
    email: 'admin@tradecore.com',
    password: await bcrypt.hash('password123', 10),
    name: 'Admin User',
    role: 'admin'
  });

  const managerUser = await User.create({
    email: 'manager@tradecore.com',
    password: await bcrypt.hash('password123', 10),
    name: 'Manager User',
    role: 'manager'
  });

  const cashierUser = await User.create({
    email: 'cashier@tradecore.com',
    password: await bcrypt.hash('password123', 10),
    name: 'Cashier User',
    role: 'cashier'
  });

  const electronicsCategory = await Category.create({ name: 'Electronics' });
  const smartphonesCategory = await Category.create({ name: 'Smartphones' });
  const laptopsCategory = await Category.create({ name: 'Laptops' });

  const appleSupplier = await Supplier.create({
    name: 'Apple Inc.',
    email: 'orders@apple.com',
    phone: '+1-800-APL-CARE'
  });

  const samsungSupplier = await Supplier.create({
    name: 'Samsung Electronics',
    email: 'orders@samsung.com',
    phone: '+1-800-SAMSUNG'
  });

  // Create products
  await Product.create({
    name: 'iPhone 15 Pro',
    description: 'Latest Apple smartphone with A17 Pro chip',
    sku: 'IPH15PRO-128',
    price: 999.99,
    cost: 800.00,
    quantity: 25,
    categoryId: smartphonesCategory.id,
    supplierId: appleSupplier.id
  });

  await Product.create({
    name: 'MacBook Pro 16"',
    description: 'High-performance laptop with M3 chip',
    sku: 'MBP16-M3',
    price: 2499.99,
    cost: 2000.00,
    quantity: 10,
    categoryId: laptopsCategory.id,
    supplierId: appleSupplier.id
  });

  await Product.create({
    name: 'Samsung Galaxy S24',
    description: 'Latest Samsung flagship smartphone',
    sku: 'SGS24-256',
    price: 899.99,
    cost: 700.00,
    quantity: 15,
    categoryId: smartphonesCategory.id,
    supplierId: samsungSupplier.id
  });

  await Product.create({
    name: 'Low Stock Item',
    description: 'This item is running low on stock',
    sku: 'LOW-STOCK-001',
    price: 15.99,
    cost: 10.00,
    quantity: 3,
    categoryId: electronicsCategory.id,
    supplierId: samsungSupplier.id
  });

  // Create sample sales
  const sale1 = await Sale.create({
    totalAmount: 1019.98,
    taxAmount: 92.73,
    discountAmount: 0,
    paymentMethod: 'card',
    status: 'completed',
    userId: cashierUser.id
  });

  await SaleItem.create({
    saleId: sale1.id,
    productId: 1, // iPhone 15 Pro
    quantity: 1,
    unitPrice: 999.99,
    subtotal: 999.99
  });

  await SaleItem.create({
    saleId: sale1.id,
    productId: 4, // Low Stock Item
    quantity: 1,
    unitPrice: 15.99,
    subtotal: 15.99
  });

  const sale2 = await Sale.create({
    totalAmount: 249.99,
    taxAmount: 22.73,
    discountAmount: 0,
    paymentMethod: 'cash',
    status: 'completed',
    userId: cashierUser.id
  });

  await SaleItem.create({
    saleId: sale2.id,
    productId: 3, // Samsung Galaxy S24
    quantity: 1,
    unitPrice: 899.99,
    subtotal: 899.99
  });

  console.log('✅ Database seeded successfully!');
  console.log('👥 Users created:');
  console.log('   - admin@tradecore.com / password123');
  console.log('   - manager@tradecore.com / password123');
  console.log('   - cashier@tradecore.com / password123');
  console.log('📦 Products created: 4 products');
  console.log('💰 Sales created: 2 sample sales');
}

// Apply authentication middleware
app.use(authenticateToken);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
  startServer();
});
