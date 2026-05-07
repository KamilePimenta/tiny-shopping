import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { IProduct } from '../../features/store/services/product.service';

@Component({
  selector: 'app-card-product',
  standalone: true,
  imports: [ButtonComponent, CurrencyPipe],
  templateUrl: './card-product.component.html',
  styleUrl: './card-product.component.scss'
})
export class CardProductComponent {
  @Input() product!: IProduct;
  @Output() purchaseEvent: EventEmitter<IProduct> = new EventEmitter();

  handlePurchase() {
    this.purchaseEvent.emit(this.product);
  }
}
