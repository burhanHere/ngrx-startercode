import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Grocery } from '../../../models/grocery.model';

@Injectable({
  providedIn: 'root',
})
export class GroceryService {
  private httpClient = inject(HttpClient);
  constructor() {}

  public getAllGroceries(): Observable<Grocery[]> {
    return this.httpClient.get<Grocery[]>('http://localhost:3000/groceries');
  }
}
