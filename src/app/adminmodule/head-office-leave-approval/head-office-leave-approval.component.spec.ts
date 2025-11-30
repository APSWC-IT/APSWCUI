import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HeadOfficeLeaveApprovalComponent } from './head-office-leave-approval.component';

describe('HeadOfficeLeaveApprovalComponent', () => {
  let component: HeadOfficeLeaveApprovalComponent;
  let fixture: ComponentFixture<HeadOfficeLeaveApprovalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HeadOfficeLeaveApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HeadOfficeLeaveApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
