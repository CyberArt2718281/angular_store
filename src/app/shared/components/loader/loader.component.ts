import {Component, OnDestroy, OnInit} from '@angular/core';
import {LoaderService} from "../../services/loader.service";
import {Subject, takeUntil} from "rxjs";

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent implements OnInit, OnDestroy {
  isShow: boolean = false;
  private _destroy: Subject<void> = new Subject<void>();

  constructor(private loaderService: LoaderService) {
  }

  ngOnInit(): void {
    this.loaderService.isShow$
      .pipe(takeUntil(this._destroy))
      .subscribe(isShow => this.isShow = isShow);
  }

  ngOnDestroy() {
    this._destroy.next();
    this._destroy.complete();
  }

}
