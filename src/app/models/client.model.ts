export interface Client {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  imageUrl: string;
  userId: string; // Referencia al usuario/tienda
}
