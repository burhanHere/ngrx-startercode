import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { GroceryService } from '../../services/groceryService/grovery-service.service';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { Grocery } from '../../../models/grocery.model';
import { groceryAction } from './grocery-actions';

@Injectable()
export class GroceryEffects {
  private actions$: Actions = inject(Actions);
  private groceryService: GroceryService = inject(GroceryService);

  loadGroceries$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(groceryAction.lOAD),
      exhaustMap(() =>
        this.groceryService.getAllGroceries().pipe(
          map((response: Grocery[]) =>
            groceryAction.lOAD_SUCCESS({ payload: response })
          ),
          catchError(() => {
            return of(groceryAction.lOAD_FAILED());
          })
        )
      )
    );
  });
}
