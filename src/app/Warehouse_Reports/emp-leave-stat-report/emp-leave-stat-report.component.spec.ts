import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpLeaveStatReportComponent } from './emp-leave-stat-report.component';

describe('EmpLeaveStatReportComponent', () => {
  let component: EmpLeaveStatReportComponent;
  let fixture: ComponentFixture<EmpLeaveStatReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmpLeaveStatReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmpLeaveStatReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
