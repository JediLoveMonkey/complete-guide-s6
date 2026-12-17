import { Component } from '@angular/core';
import { NewTicketComponent } from './new-ticket/new-ticket.component';

@Component({
  imports: [NewTicketComponent],
  selector: 'app-tickets',
  templateUrl: './tickets.component.html',
})
export class TicketsComponent {}
