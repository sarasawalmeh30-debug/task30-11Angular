import { Component } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { Product, products } from '../products/products';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  product: Product | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = products.find(item => item.id === id);

  }

  goBack() {
    this.router.navigate(['/products']);
  }

}
