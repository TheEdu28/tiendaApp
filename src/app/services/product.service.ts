import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { StorageService } from './storage.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly PRODUCTS_KEY = 'products';

  constructor(
    private storage: StorageService,
    private auth: AuthService
  ) { }

  // Obtener todos los productos del usuario actual
  getAll(): Product[] {
    const userId = this.auth.currentUserValue?.id;
    if (!userId) return [];

    const allProducts: Product[] = this.storage.get(this.PRODUCTS_KEY) || [];
    return allProducts.filter(p => p.userId === userId);
  }

  // Obtener un producto por ID
  getById(id: string): Product | undefined {
    const products = this.getAll();
    return products.find(p => p.id === id);
  }

  // Crear nuevo producto
  create(product: Omit<Product, 'id' | 'userId'>): Product {
    const userId = this.auth.currentUserValue?.id;
    if (!userId) throw new Error('Usuario no autenticado');

    const newProduct: Product = {
      ...product,
      id: this.generateId(),
      userId
    };

    const allProducts: Product[] = this.storage.get(this.PRODUCTS_KEY) || [];
    allProducts.push(newProduct);
    this.storage.set(this.PRODUCTS_KEY, allProducts);

    return newProduct;
  }

  // Actualizar producto
  update(id: string, product: Partial<Product>): boolean {
    const allProducts: Product[] = this.storage.get(this.PRODUCTS_KEY) || [];
    const index = allProducts.findIndex(p => p.id === id);

    if (index !== -1) {
      allProducts[index] = { ...allProducts[index], ...product };
      this.storage.set(this.PRODUCTS_KEY, allProducts);
      return true;
    }
    return false;
  }

  // Eliminar producto
  delete(id: string): boolean {
    const allProducts: Product[] = this.storage.get(this.PRODUCTS_KEY) || [];
    const filteredProducts = allProducts.filter(p => p.id !== id);

    if (filteredProducts.length < allProducts.length) {
      this.storage.set(this.PRODUCTS_KEY, filteredProducts);
      return true;
    }
    return false;
  }

  // Buscar productos
  search(term: string): Product[] {
    const products = this.getAll();
    const lowerTerm = term.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(lowerTerm) ||
      p.description.toLowerCase().includes(lowerTerm)
    );
  }

  // Generar ID único
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
