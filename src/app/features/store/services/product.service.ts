import { Injectable } from "@angular/core";
import { delay, Observable, of } from "rxjs";
import { MOCK_PRODUCTS_LIST } from "../data/products.mock";

export interface IProduct {
  id: number
  name: string
  price: number
  stock: number
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  getProducts(): Observable<IProduct[]> {
    return of(MOCK_PRODUCTS_LIST).pipe(delay(2000));
  }

}
