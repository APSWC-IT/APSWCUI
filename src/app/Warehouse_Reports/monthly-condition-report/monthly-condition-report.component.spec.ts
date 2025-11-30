import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyConditionReportComponent } from './monthly-condition-report.component';

describe('MonthlyConditionReportComponent', () => {
  let component: MonthlyConditionReportComponent;
  let fixture: ComponentFixture<MonthlyConditionReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MonthlyConditionReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MonthlyConditionReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
