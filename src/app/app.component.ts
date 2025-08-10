import { Component, inject, OnInit } from '@angular/core';
import { BucketComponent } from './components/bucket/bucket.component';
import { GroceryComponent } from './components/grocery/grocery.component';
import { Grocery } from '../models/grocery.model';
import { Store } from '@ngrx/store';
import { groceryAction } from './store/grocery/grocery-actions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BucketComponent, GroceryComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private store: Store<Grocery[]> = inject(Store);

  ngOnInit(): void {
    this.store.dispatch(groceryAction.lOAD());
  }
}
