import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class RegisterPage {
  username: string = '';
  password: string = '';
  confirmPassword: string = '';
  storeName: string = '';
  storeImageUrl: string = '';
  rememberMe: boolean = false;
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private storage: StorageService,
    private router: Router
  ) {}

  onRegister() {
    this.errorMessage = '';

    if (!this.username || !this.password || !this.confirmPassword || !this.storeName) {
      this.errorMessage = 'Por favor, complete todos los campos obligatorios';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden';
      return;
    }

    if (this.password.length < 4) {
      this.errorMessage = 'La contraseña debe tener al menos 4 caracteres';
      return;
    }

    const imageUrl = this.storeImageUrl || 'https://ionicframework.com/docs/img/demos/avatar.svg';

    if (this.authService.register(this.username, this.password, this.storeName, imageUrl)) {
      // Guardar credenciales si se marcó recordar
      if (this.rememberMe) {
        this.storage.set('rememberedCredentials', {
          username: this.username,
          password: this.password
        });
      }
      
      this.router.navigate(['/login']);
    } else {
      this.errorMessage = 'El usuario ya existe';
    }
  }
}
