import { Injectable, signal, computed } from '@angular/core';
import { IProduct } from './product.service';

@Injectable({ providedIn: 'root' })
export class CartStateService {
  items = signal<IProduct[]>([]);
  message = signal<string | null>(null);
  total = computed(() => this.items().reduce((acc, item) => acc + item.price, 0));

  addProduct(product: IProduct) {
    this.items.update(lista => [...lista, product]);

    this.message.set(`${product.name} adicionado!`);
    setTimeout(() => this.message.set(null), 3000);
  }

  removeProduct(index: number) {
    this.items.update(lista => lista.filter((_, i) => i !== index));
  }
}
