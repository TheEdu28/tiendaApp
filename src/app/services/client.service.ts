import { Injectable } from '@angular/core';
import { Client } from '../models/client.model';
import { StorageService } from './storage.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private readonly CLIENTS_KEY = 'clients';

  constructor(
    private storage: StorageService,
    private auth: AuthService
  ) { }

  // Obtener todos los clientes del usuario actual
  getAll(): Client[] {
    const userId = this.auth.currentUserValue?.id;
    if (!userId) return [];

    const allClients: Client[] = this.storage.get(this.CLIENTS_KEY) || [];
    return allClients.filter(c => c.userId === userId);
  }

  // Obtener un cliente por ID
  getById(id: string): Client | undefined {
    const clients = this.getAll();
    return clients.find(c => c.id === id);
  }

  // Crear nuevo cliente
  create(client: Omit<Client, 'id' | 'userId'>): Client {
    const userId = this.auth.currentUserValue?.id;
    if (!userId) throw new Error('Usuario no autenticado');

    const newClient: Client = {
      ...client,
      id: this.generateId(),
      userId
    };

    const allClients: Client[] = this.storage.get(this.CLIENTS_KEY) || [];
    allClients.push(newClient);
    this.storage.set(this.CLIENTS_KEY, allClients);

    return newClient;
  }

  // Actualizar cliente
  update(id: string, client: Partial<Client>): boolean {
    const allClients: Client[] = this.storage.get(this.CLIENTS_KEY) || [];
    const index = allClients.findIndex(c => c.id === id);

    if (index !== -1) {
      allClients[index] = { ...allClients[index], ...client };
      this.storage.set(this.CLIENTS_KEY, allClients);
      return true;
    }
    return false;
  }

  // Eliminar cliente
  delete(id: string): boolean {
    const allClients: Client[] = this.storage.get(this.CLIENTS_KEY) || [];
    const filteredClients = allClients.filter(c => c.id !== id);

    if (filteredClients.length < allClients.length) {
      this.storage.set(this.CLIENTS_KEY, filteredClients);
      return true;
    }
    return false;
  }

  // Buscar clientes
  search(term: string): Client[] {
    const clients = this.getAll();
    const lowerTerm = term.toLowerCase();
    return clients.filter(c => 
      c.name.toLowerCase().includes(lowerTerm) ||
      c.email.toLowerCase().includes(lowerTerm) ||
      c.phone.includes(term)
    );
  }

  // Generar ID único
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
