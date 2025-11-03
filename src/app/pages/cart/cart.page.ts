import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss']
})
export class CartPage implements OnInit {
  cart: any[] = [];
  total = 0;

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.loadCart();
  }

  ionViewWillEnter() {
    this.loadCart();
  }

  loadCart() {
    this.cart = this.cartService.getCart();
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cart.reduce((sum, item) => sum + item.price, 0);
  }

  removeItem(index: number) {
    this.cart.splice(index, 1);
    this.calculateTotal();
  }

  clearCart() {
    this.cartService.clearCart();
    this.loadCart();
  }

  confirmOrder() {
    // Aquí se conectará con el backend (por ahora solo muestra mensaje)
    alert('Pedido confirmado 🥤');
    this.cartService.clearCart();
    this.router.navigate(['/menu']);
  }
}
