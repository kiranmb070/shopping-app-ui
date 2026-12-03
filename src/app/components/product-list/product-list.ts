import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../service/product-service';
import { Product } from '../../common/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products: Product[] = [];
  constructor(private productService: ProductService) {}
  ngOnInit(): void {
    this.getProductsList();
  }
  getProductsList() {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
    });
  }
}
