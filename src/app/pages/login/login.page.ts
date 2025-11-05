import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class LoginPage implements OnInit {
  username: string = '';
  password: string = '';
  rememberMe: boolean = false;
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private storage: StorageService,
    private router: Router
  ) {}

  ngOnInit() {
    // Cargar credenciales guardadas si existen
    const savedCredentials = this.storage.get('rememberedCredentials');
    if (savedCredentials) {
      this.username = savedCredentials.username || '';
      this.password = savedCredentials.password || '';
      this.rememberMe = true;
    }
  }

  onLogin() {
    this.errorMessage = '';

    if (!this.username || !this.password) {
      this.errorMessage = 'Por favor, complete todos los campos';
      return;
    }

    if (this.authService.login(this.username, this.password)) {
      // Guardar o eliminar credenciales según el checkbox
      if (this.rememberMe) {
        this.storage.set('rememberedCredentials', {
          username: this.username,
          password: this.password
        });
      } else {
        this.storage.remove('rememberedCredentials');
      }
      
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = 'Usuario o contraseña incorrectos';
    }
  }
}
