import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.page.html',
  styleUrls: ['./product-form.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ProductFormPage implements OnInit {
  product: Partial<Product> = {
    name: '',
    description: '',
    quantity: 0,
    costPrice: 0,
    salePrice: 0,
    imageUrl: ''
  };
  
  isEditMode = false;
  productId: string | null = null;
  errorMessage: string = '';

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.productId = this.route.snapshot.paramMap.get('id');
    
    if (this.productId) {
      this.isEditMode = true;
      const existingProduct = this.productService.getById(this.productId);
      if (existingProduct) {
        this.product = { ...existingProduct };
      }
    }
  }

  onSubmit() {
    this.errorMessage = '';

    if (!this.product.name || !this.product.description) {
      this.errorMessage = 'Por favor, complete todos los campos obligatorios';
      return;
    }

    if (this.product.quantity! < 0 || this.product.costPrice! < 0 || this.product.salePrice! < 0) {
      this.errorMessage = 'Los valores numéricos no pueden ser negativos';
      return;
    }

    const imageUrl = this.product.imageUrl || 'https://ionicframework.com/docs/img/demos/card-media.png';

    if (this.isEditMode && this.productId) {
      this.productService.update(this.productId, {
        ...this.product,
        imageUrl
      });
    } else {
      this.productService.create({
        name: this.product.name!,
        description: this.product.description!,
        quantity: this.product.quantity!,
        costPrice: this.product.costPrice!,
        salePrice: this.product.salePrice!,
        imageUrl
      });
    }

    this.router.navigate(['/products']);
  }

  logout() {
    this.authService.logout();
  }
}
