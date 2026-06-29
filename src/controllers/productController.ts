import { Request, Response } from 'express';
import { AppDataSource } from '../config/db';
import { Product } from '../models/Product';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const productRepository = AppDataSource.getRepository(Product);
    const products = await productRepository.find();
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const productRepository = AppDataSource.getRepository(Product);
    const product = await productRepository.findOneBy({ id: parseInt(id) });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  const { title, description, price, image } = req.body;

  if (!title || !description || price === undefined || !image) {
    return res.status(400).json({ message: 'Please provide all product fields: title, description, price, image' });
  }

  try {
    const productRepository = AppDataSource.getRepository(Product);
    const product = productRepository.create({
      title,
      description,
      price: parseFloat(price),
      image,
    });
    await productRepository.save(product);
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
};
