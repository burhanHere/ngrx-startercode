import {
  createAction,
  createActionGroup,
  emptyProps,
  props,
} from '@ngrx/store';
import { Grocery } from '../../../models/grocery.model';

// export const LOAD_GROCERIES = createAction(
//   'Groceries [LOAD_ITEMS]',
//   props<{ payload: Groce ry[] }>()
// );

export const groceryAction = createActionGroup({
  source: 'Grocery',
  events: {
    LOAD: emptyProps(),
    LOAD_SUCCESS: props<{ payload: Grocery[] }>(),
    LOAD_FAILED: emptyProps(),
  },
});
