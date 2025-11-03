import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private products = [
    {
      id: '1',
      name: 'Jugo de Fresa',
      description: 'Refrescante jugo natural de fresa.',
      benefits: ['Rico en vitamina C', 'Fortalece el sistema inmune'],
      price: 8.5,
      image: 'assets/images/fresa.jpg'
    },
    {
      id: '2',
      name: 'Jugo de Papaya',
      description: 'Natural, sin azúcar añadida.',
      benefits: ['Favorece la digestión', 'Buena fuente de antioxidantes'],
      price: 7.0,
      image: 'assets/images/papaya.jpg'
    }
  ];

  getAllProducts() {
    return this.products;
  }

  getProductById(id: string) {
    return this.products.find(p => p.id === id);
  }
}
