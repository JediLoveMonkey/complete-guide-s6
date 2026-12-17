import { ChangeDetectorRef } from '@angular/core';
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

  describe('header', () => {
    it('should render the logo', () => {
      const logo = element.querySelector<HTMLImageElement>('#logo img');
      expect(logo?.getAttribute('src')).toBe('logo.png');
    });

    it('should render the navigation links and logout button', () => {
      const links = Array.from(element.querySelectorAll('nav a')).map((a) => a.textContent?.trim());
      expect(links).toEqual(['Home', 'Management']);
      expect(element.querySelector('nav button')?.textContent).toContain('Logout');
    });
  });

  describe('server status', () => {
    const setStatus = async (status: string) => {
      component.currentStatus = status;
      fixture.componentRef.injector.get(ChangeDetectorRef).markForCheck();
      await fixture.whenStable();
    };

    const statusText = () =>
      Array.from(element.querySelectorAll('.dashboard-item:first-child article > div p')).map((p) =>
        p.textContent?.trim(),
      );

    it('should start as online', () => {
      expect(component.currentStatus).toBe('online');
      expect(statusText()).toEqual(['Servers are online', 'All systems are operational.']);
    });

    it('should show the offline message when the status is offline', async () => {
      await setStatus('offline');
      expect(statusText()).toEqual([
        'Servers are offline',
        'Functionality should be restored soon.',
      ]);
    });

    it('should show the unknown message for any other status', async () => {
      await setStatus('something-else');
      expect(statusText()).toEqual(['Server status is unknown', 'Fetching server status failed.']);
    });
  });

  describe('traffic chart', () => {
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

  describe('support tickets', () => {
    it('should show the placeholder text', () => {
      expect(element.querySelector('#status')?.textContent?.trim()).toBe('Todo...');
    });
  });
});
