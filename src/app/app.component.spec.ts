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

  it('should render the dashboard item images', () => {
    const images = Array.from(element.querySelectorAll('.dashboard-item header img')).map((img) =>
      img.getAttribute('src'),
    );
    expect(images).toEqual(['status.png', 'globe.png', 'list.png']);
  });

  it('should render each component inside its own dashboard item', () => {
    const content = Array.from(element.querySelectorAll('.dashboard-item')).map((item) =>
      item.querySelector('article > header + *')?.tagName.toLowerCase(),
    );
    expect(content).toEqual(['app-server-status', 'app-traffic', 'app-tickets']);
  });
});
