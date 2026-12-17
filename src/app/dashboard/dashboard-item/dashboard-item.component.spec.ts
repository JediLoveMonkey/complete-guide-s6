import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardItemComponent } from './dashboard-item.component';

@Component({
  imports: [DashboardItemComponent],
  selector: 'app-test-host',
  template: `
    <app-dashboard-item [title]="title()" [image]="{ src: 'test.png', alt: 'A test icon' }">
      <p id="projected">Projected content</p>
    </app-dashboard-item>
  `,
})
class TestHostComponent {
  title = signal('Test Title');
}

describe('DashboardItemComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let element: HTMLElement;

  const titleText = () => element.querySelector('header h2')?.textContent?.trim();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should render the title', () => {
    expect(titleText()).toBe('Test Title');
  });

  it('should update the title when the input changes', async () => {
    fixture.componentInstance.title.set('New Title');
    await fixture.whenStable();
    expect(titleText()).toBe('New Title');
  });

  it('should render the image with its alt text', () => {
    const image = element.querySelector('header img');
    expect(image?.getAttribute('src')).toBe('test.png');
    expect(image?.getAttribute('alt')).toBe('A test icon');
  });

  it('should project content into the card, after the header', () => {
    const projected = element.querySelector('.dashboard-item > article > header + #projected');
    expect(projected?.textContent).toBe('Projected content');
  });
});
