import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServerStatusComponent } from './server-status.component';

describe('ServerStatusComponent', () => {
  let fixture: ComponentFixture<ServerStatusComponent>;
  let component: ServerStatusComponent;
  let element: HTMLElement;

  const setStatus = async (status: string) => {
    component.currentStatus = status;
    fixture.componentRef.injector.get(ChangeDetectorRef).markForCheck();
    await fixture.whenStable();
  };

  const statusText = () =>
    Array.from(element.querySelectorAll('p')).map((p) => p.textContent?.trim());

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerStatusComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ServerStatusComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the card icon', () => {
    expect(element.querySelector('header img')?.getAttribute('src')).toBe('status.png');
  });

  it('should render the card title', () => {
    expect(element.querySelector('header h2')?.textContent?.trim()).toBe('Server Status');
  });

  it('should start as online', () => {
    expect(component.currentStatus).toBe('online');
    expect(statusText()).toEqual(['Servers are online', 'All systems are operational.']);
  });

  it('should show the offline message when the status is offline', async () => {
    await setStatus('offline');
    expect(statusText()).toEqual(['Servers are offline', 'Functionality should be restored soon.']);
  });

  it('should show the unknown message for any other status', async () => {
    await setStatus('something-else');
    expect(statusText()).toEqual(['Server status is unknown', 'Fetching server status failed.']);
  });
});
