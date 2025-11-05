import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonicModule, AlertController } from '@ionic/angular';
import { ClientService } from '../../services/client.service';
import { AuthService } from '../../services/auth.service';
import { Client } from '../../models/client.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.page.html',
  styleUrls: ['./clients.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class ClientsPage implements OnInit {
  clients: Client[] = [];
  filteredClients: Client[] = [];
  searchTerm: string = '';
  currentUser: User | null = null;

  constructor(
    private clientService: ClientService,
    private authService: AuthService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
    });
    this.loadClients();
  }

  ionViewWillEnter() {
    this.loadClients();
  }

  loadClients() {
    this.clients = this.clientService.getAll();
    this.filteredClients = [...this.clients];
  }

  handleSearch(event: any) {
    const query = event.target.value.toLowerCase();
    this.searchTerm = query;

    if (query.trim() === '') {
      this.filteredClients = [...this.clients];
    } else {
      this.filteredClients = this.clientService.search(query);
    }
  }

  async deleteClient(client: Client) {
    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: `¿Estás seguro de eliminar al cliente "${client.name}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.clientService.delete(client.id);
            this.loadClients();
          }
        }
      ]
    });

    await alert.present();
  }

  logout() {
    this.authService.logout();
  }
}
