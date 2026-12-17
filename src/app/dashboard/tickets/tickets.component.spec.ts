import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketsComponent } from './tickets.component';

describe('TicketsComponent', () => {
  let fixture: ComponentFixture<TicketsComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TicketsComponent);
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the new ticket form', () => {
    expect(element.querySelector('#new-ticket app-new-ticket form')).toBeTruthy();
  });
});
