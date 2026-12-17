import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrafficComponent } from './traffic.component';

describe('TrafficComponent', () => {
  let fixture: ComponentFixture<TrafficComponent>;
  let component: TrafficComponent;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrafficComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TrafficComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the card icon', () => {
    expect(element.querySelector('header img')?.getAttribute('src')).toBe('globe.png');
  });

  it('should render the card title', () => {
    expect(element.querySelector('header h2')?.textContent?.trim()).toBe('Traffic');
  });

  const bars = () => Array.from(element.querySelectorAll<HTMLElement>('#chart div'));

  it('should calculate the max traffic from the data', () => {
    expect(component.maxTraffic).toBe(589);
  });

  it('should render one bar per data point', () => {
    expect(bars().length).toBe(component.dummyTrafficData.length);
  });

  it('should size each bar relative to the max traffic', () => {
    bars().forEach((bar, i) => {
      const expected = (component.dummyTrafficData[i].value / component.maxTraffic) * 100;
      expect(parseFloat(bar.style.height)).toBeCloseTo(expected, 3);
    });
  });

  it('should render the tallest bar at 100%', () => {
    const heights = bars().map((bar) => parseFloat(bar.style.height));
    expect(Math.max(...heights)).toBe(100);
  });
});
