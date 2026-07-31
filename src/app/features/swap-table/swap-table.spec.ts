import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwapTable } from './swap-table';

describe('SwapTable', () => {
  let component: SwapTable;
  let fixture: ComponentFixture<SwapTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwapTable],
    }).compileComponents();

    fixture = TestBed.createComponent(SwapTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
