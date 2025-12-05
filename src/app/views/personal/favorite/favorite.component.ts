import {Component, OnDestroy, OnInit} from '@angular/core';
import {trackByIndex} from "../../../shared/utils/track-by";
import {environment} from "../../../../environments/environment";
import {FavoriteService} from "../../../shared/services/favorite.service";
import {FavoriteType} from "../../../../types/personal/favorite/favorite.type";
import {DefaultResponseType} from "../../../../types/common/DefaultResponse.type";
import {Router} from "@angular/router";
import {ToastService} from "../../../shared/services/toast.service";
import {Subject, takeUntil} from "rxjs";

@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.component.html',
  styleUrls: ['./favorite.component.scss']
})
export class FavoriteComponent implements OnInit, OnDestroy {
  products: FavoriteType[] = [];
  private _destroy$: Subject<void> = new Subject<void>();
  constructor(private favoriteService: FavoriteService, private router: Router, private toastService: ToastService) {
  }

  ngOnInit(): void {
    this.favoriteService.getFavorite()
      .pipe(takeUntil(this._destroy$)).subscribe({
      next: (data: DefaultResponseType | FavoriteType[]) => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error = (data as DefaultResponseType).message;
          throw new Error(error);
        }

        this.products = data as FavoriteType[];
      },
      error: (err: Error) => {
        console.error(err);
        this.toastService.showToast('error',
          'Ошибка', 'Ошибка при получении товаров "избранное"');

      }
    });
  }

  removeFavoriteProduct(id: string): void {
    this.favoriteService.deleteFavorite(id).pipe(takeUntil(this._destroy$)).subscribe((data:DefaultResponseType)=>{
      if(data.error) {
        this.toastService.showToast('error', 'Ошибка'  ,'Ошибка при удалении товара из избранное' );
        throw new Error(data.message);
      }
      this.products = this.products.filter(product => product.id !== id);
      this.toastService.showToast('success', 'Успешно'  ,"Продукт успешно удален из избранное" );
    })
  }
  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
  }
  protected readonly trackByIndex = trackByIndex;
  protected readonly environment = environment;
}
