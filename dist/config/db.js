"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const dotenv_1 = __importDefault(require("dotenv"));
const User_1 = require("../models/User");
const Product_1 = require("../models/Product");
const Order_1 = require("../models/Order");
dotenv_1.default.config();
const isRemote = process.env.DB_HOST !== 'localhost' && process.env.DB_HOST !== '127.0.0.1';
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'simple_ecommerce',
    synchronize: true, // Auto-create tables (useful for development)
    logging: false,
    entities: [User_1.User, Product_1.Product, Order_1.Order],
    migrations: [],
    subscribers: [],
    ssl: isRemote ? { rejectUnauthorized: false } : undefined,
});
const seedProducts = async () => {
    try {
        const productRepository = exports.AppDataSource.getRepository(Product_1.Product);
        const count = await productRepository.count();
        if (count === 0) {
            console.log('Seeding products database...');
            const sampleProducts = [
                {
                    title: 'Premium Wireless Headphones',
                    description: 'Experience studio-quality sound with active noise cancellation, Bluetooth 5.0, and up to 40 hours of battery life.',
                    price: 99.99,
                    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
                },
                {
                    title: 'Minimalist Leather Watch',
                    description: 'A classic, sleek timepiece featuring genuine leather strap, water-resistant design, and quartz movement.',
                    price: 149.50,
                    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
                },
                {
                    title: 'Ergonomic Mechanical Keyboard',
                    description: 'Backlit RGB keys, tactile blue switches, and ergonomic aluminum body designed for gaming and productivity.',
                    price: 89.99,
                    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60',
                },
                {
                    title: 'Smart Fitness Band',
                    description: 'Track your steps, heart rate, sleep quality, and daily activities with this waterproof smart band.',
                    price: 49.99,
                    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60',
                },
                {
                    title: 'Waterproof Bluetooth Speaker',
                    description: 'Compact wireless speaker with rich bass, IPX7 waterproof rating, and 24 hours of continuous playtime.',
                    price: 39.99,
                    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&auto=format&fit=crop&q=60',
                },
            ];
            for (const p of sampleProducts) {
                const product = productRepository.create(p);
                await productRepository.save(product);
            }
            console.log('Successfully seeded 5 sample products!');
        }
    }
    catch (error) {
        console.error('Error seeding products:', error);
    }
};
const connectDB = async () => {
    try {
        await exports.AppDataSource.initialize();
        console.log('MySQL Database Connected successfully via TypeORM');
        await seedProducts();
    }
    catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
