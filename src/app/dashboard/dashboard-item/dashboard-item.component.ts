import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dashboard-item',
  templateUrl: './dashboard-item.component.html',
})
export class DashboardItemComponent {
  readonly title = input.required<string>();
  readonly image = input.required<{ src: string; alt: string }>();
}
