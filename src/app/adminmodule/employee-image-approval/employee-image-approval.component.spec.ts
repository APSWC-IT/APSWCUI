import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeImageApprovalComponent } from './employee-image-approval.component';

describe('EmployeeImageApprovalComponent', () => {
  let component: EmployeeImageApprovalComponent;
  let fixture: ComponentFixture<EmployeeImageApprovalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmployeeImageApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmployeeImageApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
