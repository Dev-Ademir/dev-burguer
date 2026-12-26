import axios from 'axios';
import FormData from 'form-data';
import fs from 'node:fs';
import { config } from './config.js';
import { products } from './data/products.js';
import { category } from './data/category.js';

// Preencha as informações no arquivo "./config.js"
const api = axios.create({
  baseURL: config.apiUrl,
  headers: {
    Authorization: `Bearer ${config.userToken}`,
  },
  maxBodyLength: Infinity,
  maxContentLength: Infinity,
});

// Pra rodar é só dar um "npm start"
async function seed() {
  for (const categories of category) {
    const categoryForm = new FormData();
    categoryForm.maxDataSize = Infinity;

    categoryForm.append('name', categories.name);
    categoryForm.append('file', fs.createReadStream(categories.file));

    try {
      const { data: createdCategory } = await api.post('/category', categoryForm, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });
  
      console.log(createdCategory);
    } catch (err) {
      console.log(err);
      process.exit();
    }
  }

  for (const product of products) {
    const productForm = new FormData();

    productForm.append('name', product.name);
    productForm.append('price', product.price);
    productForm.append('category_id', product.category_id);
    productForm.append('offer', String(product.offer));
    productForm.append('file', fs.createReadStream(product.file));


    try {
      const { data: createdProduct } = await api.post('/products', productForm, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });
  
      console.log(createdProduct);
    } catch (err) {
      console.log(err);
      process.exit();
    }
  }
}

seed();