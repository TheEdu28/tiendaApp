import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ClientService } from '../../services/client.service';
import { AuthService } from '../../services/auth.service';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.page.html',
  styleUrls: ['./client-form.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ClientFormPage implements OnInit {
  client: Partial<Client> = {
    name: '',
    address: '',
    phone: '',
    email: '',
    imageUrl: ''
  };
  
  isEditMode = false;
  clientId: string | null = null;
  errorMessage: string = '';

  constructor(
    private clientService: ClientService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.clientId = this.route.snapshot.paramMap.get('id');
    
    if (this.clientId) {
      this.isEditMode = true;
      const existingClient = this.clientService.getById(this.clientId);
      if (existingClient) {
        this.client = { ...existingClient };
      }
    }
  }

  onSubmit() {
    this.errorMessage = '';

    if (!this.client.name || !this.client.address || !this.client.phone || !this.client.email) {
      this.errorMessage = 'Por favor, complete todos los campos obligatorios';
      return;
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.client.email)) {
      this.errorMessage = 'Por favor, ingrese un correo electrónico válido';
      return;
    }

    const imageUrl = this.client.imageUrl || 'https://ionicframework.com/docs/img/demos/avatar.svg';

    if (this.isEditMode && this.clientId) {
      this.clientService.update(this.clientId, {
        ...this.client,
        imageUrl
      });
    } else {
      this.clientService.create({
        name: this.client.name!,
        address: this.client.address!,
        phone: this.client.phone!,
        email: this.client.email!,
        imageUrl
      });
    }

    this.router.navigate(['/clients']);
  }

  logout() {
    this.authService.logout();
  }
}
