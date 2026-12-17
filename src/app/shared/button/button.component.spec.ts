import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';

@Component({
  imports: [ButtonComponent],
  selector: 'app-test-host',
  template: `<button appButton icon="→">Save</button>`,
})
class TestHostComponent {}

describe('ButtonComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should project the label into the button', () => {
    expect(element.querySelector('button > span:first-child')?.textContent?.trim()).toBe('Save');
  });

  it('should render the icon after the label', () => {
    expect(element.querySelector('button > span:first-child + .icon')?.textContent).toBe('→');
  });
});
