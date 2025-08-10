import { Component, inject, Signal } from '@angular/core';
import { Grocery } from '../../../models/grocery.model';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import {
  ADD_TO_BUCKET,
  REMOVE_TO_BUCKET,
} from '../../store/bucket/bucket-actoin';
import {
  selectGroceries,
  selectGroceryByType,
} from '../../store/grocery/grocery-selectors';

@Component({
  selector: 'app-grocery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grocery.component.html',
  styleUrl: './grocery.component.css',
})
export class GroceryComponent {
  private store: Store<{ groceries: Grocery[] }> = inject(Store);

  public groceries$: Observable<Grocery[]>;
  public filterGroceries$: Observable<Grocery[]> | undefined;

  constructor() {
    this.groceries$ = this.store.select(selectGroceries);
    this.filterGroceries$ = undefined;
  }

  onTypeChange(event: Event) {
    const selectedType = (event.target as HTMLSelectElement).value;
    if (selectedType) {
      this.filterGroceries$ = this.store.select(
        selectGroceryByType(selectedType)
      );
    } else {
      this.filterGroceries$ = undefined;
    }
  }

  public increment(item: Grocery) {
    const payload = {
      id: item.id,
      name: item.name,
      quantity: 1,
    };
    this.store.dispatch(ADD_TO_BUCKET({ payload: payload }));
  }

  public decrement(item: Grocery) {
    const payload = {
      id: item.id,
      name: item.name,
    };
    this.store.dispatch(REMOVE_TO_BUCKET({ payload: payload }));
  }
}
