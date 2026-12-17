import { Component } from '@angular/core';
import { ButtonComponent } from '../shared/button/button.component';

@Component({
  imports: [ButtonComponent],
  selector: 'app-header',
  templateUrl: './header.component.html',
})
export class HeaderComponent {}
