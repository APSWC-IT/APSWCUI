import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PerformanceAppraisalReportComponent } from './performance-appraisal-report.component';

describe('PerformanceAppraisalReportComponent', () => {
  let component: PerformanceAppraisalReportComponent;
  let fixture: ComponentFixture<PerformanceAppraisalReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PerformanceAppraisalReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PerformanceAppraisalReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
