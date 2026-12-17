import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  readonly icon = input.required<string>();
}
