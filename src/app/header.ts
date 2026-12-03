import { Component } from '@angular/core';
import { Catalogue } from './catalogue/catalogue';

@Component({
  selector: 'app-root',
  imports: [Catalogue],
  templateUrl: './header.html',
})
export class Header {
  title = 'Pink Market';
}
