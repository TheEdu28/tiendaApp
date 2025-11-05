export interface Product {
  id: string;
  name: string;
  description: string;
  quantity: number;
  costPrice: number;
  salePrice: number;
  imageUrl: string;
  userId: string; // Referencia al usuario/tienda
}
