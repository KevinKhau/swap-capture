import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwapForm } from './swap-form';

describe('SwapForm', () => {
  let component: SwapForm;
  let fixture: ComponentFixture<SwapForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwapForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SwapForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
