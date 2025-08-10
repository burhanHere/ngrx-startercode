import { createReducer, on } from '@ngrx/store';
import { Bucket } from '../../../models/bucket.model';
import { ADD_TO_BUCKET, REMOVE_TO_BUCKET } from './bucket-actoin';
import { act } from '@ngrx/effects';
import { IterableDiffers } from '@angular/core';

const initialState: Bucket[] = [];

export const bucketReducer = createReducer(
  initialState,
  on(ADD_TO_BUCKET, (state, action) => {
    const bucketItem = state.find((item) => item.id === action.payload.id);
    if (bucketItem) {
      return state.map((item) => {
        return item.id === bucketItem.id
          ? { ...item, quantity: item.quantity + action.payload.quantity }
          : item;
      });
    } else {
      return [...state, action.payload];
    }
  }),
  on(REMOVE_TO_BUCKET, (state, action) => {
    const bucketItem = state.find((item) => item.id === action.payload.id);
    if (bucketItem) {
      if (bucketItem.quantity > 1) {
        return state.map((item) => {
          return item.id === bucketItem.id
            ? {
                ...bucketItem,
                quantity: bucketItem.quantity - 1,
              }
            : item;
        });
      } else {
        // if quantity is 1
        return state.filter((x) => x.id !== bucketItem?.id);
      }
    } else {
      return state;
    }
  })
);
