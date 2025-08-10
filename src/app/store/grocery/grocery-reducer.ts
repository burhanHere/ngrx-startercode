import { createReducer, on } from '@ngrx/store';
import { Grocery } from '../../models/grocery';
import { groceryAction } from './grocery-actions';

// const initialState: Grocery[] = [
//   { id: 1, name: 'Milk', type: 'Drinks' },
//   { id: 2, name: 'Banana', type: 'Fruits' },
//   { id: 3, name: 'Lays Chips', type: 'Snacks' },
//   { id: 4, name: 'Doritos', type: 'Snacks' },
// ];

const initialState: Grocery[] = [];

export const groceryReducer = createReducer(
  initialState,
  on(groceryAction.lOAD_SUCCESS, (state, action) => {
    return action.payload;
  }),
  on(groceryAction.lOAD_FAILED, (state, action) => {
    return [];
  })
);
