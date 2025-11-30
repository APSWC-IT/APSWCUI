import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DeadStockAnnualReportComponent } from './dead-stock-annual-report.component';

describe('DeadStockAnnualReportComponent', () => {
  let component: DeadStockAnnualReportComponent;
  let fixture: ComponentFixture<DeadStockAnnualReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DeadStockAnnualReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeadStockAnnualReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
