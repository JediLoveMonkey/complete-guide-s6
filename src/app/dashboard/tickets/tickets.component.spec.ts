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

  it('should render the card icon', () => {
    expect(element.querySelector('header img')?.getAttribute('src')).toBe('list.png');
  });

  it('should render the card title', () => {
    expect(element.querySelector('header h2')?.textContent?.trim()).toBe('Support Tickets');
  });

  it('should show the placeholder text', () => {
    expect(element.querySelector('#status')?.textContent?.trim()).toBe('Todo...');
  });
});
