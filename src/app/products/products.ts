import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone: true,
})
export class Products implements OnInit {
  products!: Array<any>;

  constructor() {}

  ngOnInit() {
    this.products = [
      { id: 1, name: 'Computer', price: 3000, selected: true },
      { id: 2, name: 'Printer', price: 2500, selected: false },
      { id: 3, name: 'Smart phone', price: 6500, selected: true },
    ];
  }
}

