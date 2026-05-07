import { Component, inject } from '@angular/core';
import { CartStateService } from './services/cart.service';
import { StoreListComponent } from './store-list/store-list.component';
import { StoreCartComponent } from './store-cart/store-cart.component';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [StoreListComponent, StoreCartComponent],
  templateUrl: './store.component.html',
  styleUrl: './store.component.scss'
})
export class StoreComponent {
  _cartState = inject(CartStateService);

  produtos = [
    { id: 1, nome: 'Teclado Mecânico', preco: 250 },
    { id: 2, nome: 'Mouse Gamer', preco: 150 },
    { id: 3, nome: 'Monitor 144hz', preco: 1200 }
  ];
}
