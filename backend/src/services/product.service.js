import * as productRepo from '../repositories/product.repository.js';

export const createProduct = async (data) => {
  return await productRepo.create(data);
};

export const getProducts = async () => {
  return await productRepo.findAll();
};