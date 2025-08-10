import { createAction, props } from '@ngrx/store';
import { Grocery } from '../../models/grocery';
import { Bucket } from '../../../models/bucket.model';

export const ADD_TO_BUCKET = createAction(
  'Bucket [ADD_ITEM]',
  props<{ payload: Bucket }>()
);

export const REMOVE_TO_BUCKET = createAction(
  'Bucket [REMOVE_ITEM]',
  props<{ payload: Partial<Bucket> }>()
);
