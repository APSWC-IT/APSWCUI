import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EnhancementDailyStockInsuranceComponent } from './enhancement-daily-stock-insurance.component';

describe('EnhancementDailyStockInsuranceComponent', () => {
  let component: EnhancementDailyStockInsuranceComponent;
  let fixture: ComponentFixture<EnhancementDailyStockInsuranceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EnhancementDailyStockInsuranceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EnhancementDailyStockInsuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
