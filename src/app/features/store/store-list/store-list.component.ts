import { Component, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IProduct, ProductService } from '../services/product.service';
import { AsyncPipe } from '@angular/common';
import { CartStateService } from '../services/cart.service';
import { CardProductComponent } from '../../../shared/card-product/card-product.component';

@Component({
  selector: 'app-store-list',
  standalone: true,
  imports: [AsyncPipe, CardProductComponent],
  templateUrl: './store-list.component.html',
  styleUrl: './store-list.component.scss'
})
export class StoreListComponent {
  private _productService = inject(ProductService);
  private _cartStateService = inject(CartStateService);

  public $products: Observable<IProduct[]> = of([]);

  ngOnInit() {
    this.$products = this._productService.getProducts();
  }

  handlePurchase(product: IProduct) {
    this._cartStateService.addProduct(product);
  }
}
