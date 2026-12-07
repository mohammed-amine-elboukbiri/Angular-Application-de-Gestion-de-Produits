import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone: true,
})
export class Products {
  products = [
    { name: 'Computer', price: 3000, selected: true },
    { name: 'Printer', price: 2500, selected: false },
    { name: 'Smart phone', price: 6500, selected: true },
  ];
}
