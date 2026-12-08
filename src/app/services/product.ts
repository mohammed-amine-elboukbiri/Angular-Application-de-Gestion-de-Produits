import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Product {
  products = [
    { id: 1, name: 'Computer', price: 3000, selected: true },
    { id: 2, name: 'Printer', price: 2500, selected: false },
    { id: 3, name: 'Smart phone', price: 6500, selected: true },
  ];

  getAllProducts() {
    return this.products;
  }

  deleteProduct(product : any) {
    this.products= this.products.filter((p: any) => p.id != product.id);
  }
}
