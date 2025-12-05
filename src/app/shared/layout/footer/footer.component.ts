import {Component, Input, OnInit} from '@angular/core';
import {trackById} from "../../utils/track-by";
import {MapType} from "../../../../types/category/mapType.type";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  protected readonly trackById = trackById;
  @Input() categories!: MapType[];

  constructor() {
  }

  ngOnInit(): void {
  }

}
