import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VarietyWiseDailyTransactionReportComponent } from './variety-wise-daily-transaction-report.component';

describe('VarietyWiseDailyTransactionReportComponent', () => {
  let component: VarietyWiseDailyTransactionReportComponent;
  let fixture: ComponentFixture<VarietyWiseDailyTransactionReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VarietyWiseDailyTransactionReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VarietyWiseDailyTransactionReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
