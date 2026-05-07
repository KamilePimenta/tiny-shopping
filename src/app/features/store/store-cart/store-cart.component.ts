import { Component, inject } from '@angular/core';
import { CartStateService } from '../services/cart.service';
import { ButtonIconComponent } from "../../../shared/button-icon/button-icon.component";
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-store-cart',
  standalone: true,
  imports: [ButtonIconComponent, CurrencyPipe],
  templateUrl: './store-cart.component.html',
  styleUrl: './store-cart.component.scss'
})
export class StoreCartComponent {
  _cartState = inject(CartStateService);

  handleRemove(index: number) {
    this._cartState.removeProduct(index)
  }
}
