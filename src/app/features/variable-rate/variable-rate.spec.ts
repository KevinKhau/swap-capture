import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VariableRate } from './variable-rate';

describe('VariableRate', () => {
  let component: VariableRate;
  let fixture: ComponentFixture<VariableRate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VariableRate],
    }).compileComponents();

    fixture = TestBed.createComponent(VariableRate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
