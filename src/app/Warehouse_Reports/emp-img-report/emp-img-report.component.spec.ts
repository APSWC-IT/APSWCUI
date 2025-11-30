import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpImgReportComponent } from './emp-img-report.component';

describe('EmpImgReportComponent', () => {
  let component: EmpImgReportComponent;
  let fixture: ComponentFixture<EmpImgReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmpImgReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmpImgReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
