import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewTicketComponent } from './new-ticket.component';

describe('NewTicketComponent', () => {
  let component: NewTicketComponent;
  let fixture: ComponentFixture<NewTicketComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewTicketComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NewTicketComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a submit button inside the form', () => {
    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    expect(button?.textContent).toContain('Submit');
    expect(button?.type).toBe('submit');
    expect(button?.form).toBeTruthy();
  });
});
