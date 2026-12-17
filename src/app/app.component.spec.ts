import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should render the dashboard items', () => {
    const headings = Array.from(element.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual(['Server Status', 'Traffic', 'Support Tickets']);
  });

  it('should render the header', () => {
    expect(element.querySelector('app-header')).toBeTruthy();
  });

  it('should render the server status', () => {
    expect(element.querySelector('.dashboard-item app-server-status')).toBeTruthy();
  });

  it('should render the traffic chart', () => {
    expect(element.querySelector('.dashboard-item app-traffic')).toBeTruthy();
  });

  it('should render the support tickets', () => {
    expect(element.querySelector('.dashboard-item app-tickets')).toBeTruthy();
  });
});
