import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.model';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;
  private readonly USERS_KEY = 'users';
  private readonly CURRENT_USER_KEY = 'currentUser';

  constructor(
    private storage: StorageService,
    private router: Router
  ) {
    this.currentUserSubject = new BehaviorSubject<User | null>(this.storage.get(this.CURRENT_USER_KEY));
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  // Registro de nuevo usuario
  register(username: string, password: string, storeName: string, storeImageUrl: string): boolean {
    const users: User[] = this.storage.get(this.USERS_KEY) || [];
    
    // Verificar si el usuario ya existe
    if (users.find(u => u.username === username)) {
      return false;
    }

    const newUser: User = {
      id: this.generateId(),
      username,
      password, // En producción, debería hashearse
      storeName,
      storeImageUrl
    };

    users.push(newUser);
    this.storage.set(this.USERS_KEY, users);
    return true;
  }

  // Login
  login(username: string, password: string): boolean {
    const users: User[] = this.storage.get(this.USERS_KEY) || [];
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      this.storage.set(this.CURRENT_USER_KEY, user);
      this.currentUserSubject.next(user);
      return true;
    }
    return false;
  }

  // Logout
  logout(): void {
    this.storage.remove(this.CURRENT_USER_KEY);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  // Verificar si está autenticado
  isAuthenticated(): boolean {
    return this.currentUserValue !== null;
  }

  // Auto-login al iniciar la app
  autoLogin(): boolean {
    const user = this.storage.get(this.CURRENT_USER_KEY);
    if (user) {
      this.currentUserSubject.next(user);
      return true;
    }
    return false;
  }

  // Actualizar datos del usuario
  updateUser(user: User): void {
    const users: User[] = this.storage.get(this.USERS_KEY) || [];
    const index = users.findIndex(u => u.id === user.id);
    
    if (index !== -1) {
      users[index] = user;
      this.storage.set(this.USERS_KEY, users);
      this.storage.set(this.CURRENT_USER_KEY, user);
      this.currentUserSubject.next(user);
    }
  }

  // Generar ID único
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
