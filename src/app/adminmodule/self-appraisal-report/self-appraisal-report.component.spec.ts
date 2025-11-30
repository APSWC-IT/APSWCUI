import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelfAppraisalReportComponent } from './self-appraisal-report.component';

describe('SelfAppraisalReportComponent', () => {
  let component: SelfAppraisalReportComponent;
  let fixture: ComponentFixture<SelfAppraisalReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelfAppraisalReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelfAppraisalReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
