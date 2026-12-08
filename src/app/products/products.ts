import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone: true,
})
export class Products implements OnInit {
  products: any;

  constructor(private productService : ProductService) {}

  ngOnInit() {

  }

  handleDelete(product: any) {
    let v = confirm('vous ete sure de supprimer ?');
    if (v==true) {
      this.products= this.products.filter((p: any) => p.id != product.id);
    }
  }
}

