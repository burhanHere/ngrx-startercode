import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Grocery } from '../../models/grocery';

export const selectGroceries = createFeatureSelector<Grocery[]>('groceries');

export const selectGroceryByType = (typeName: string) =>
  createSelector(selectGroceries, (state) => {
    const temp = state.filter((item) => item.type === typeName);
    return temp;
  });
