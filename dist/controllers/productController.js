"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProduct = exports.getProductById = exports.getProducts = void 0;
const db_1 = require("../config/db");
const Product_1 = require("../models/Product");
const getProducts = async (req, res) => {
    try {
        const productRepository = db_1.AppDataSource.getRepository(Product_1.Product);
        const products = await productRepository.find();
        return res.status(200).json(products);
    }
    catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.getProducts = getProducts;
const getProductById = async (req, res) => {
    const { id } = req.params;
    try {
        const productRepository = db_1.AppDataSource.getRepository(Product_1.Product);
        const product = await productRepository.findOneBy({ id: parseInt(id) });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        return res.status(200).json(product);
    }
    catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.getProductById = getProductById;
const createProduct = async (req, res) => {
    const { title, description, price, image } = req.body;
    if (!title || !description || price === undefined || !image) {
        return res.status(400).json({ message: 'Please provide all product fields: title, description, price, image' });
    }
    try {
        const productRepository = db_1.AppDataSource.getRepository(Product_1.Product);
        const product = productRepository.create({
            title,
            description,
            price: parseFloat(price),
            image,
        });
        await productRepository.save(product);
        return res.status(201).json(product);
    }
    catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
};
exports.createProduct = createProduct;
