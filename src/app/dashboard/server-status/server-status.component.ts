import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-server-status',
  templateUrl: './server-status.component.html',
})
export class ServerStatusComponent {
  currentStatus = 'online';
}
