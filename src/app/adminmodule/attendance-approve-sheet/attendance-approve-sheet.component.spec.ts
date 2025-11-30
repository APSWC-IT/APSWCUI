import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AttendanceApproveSheetComponent } from './attendance-approve-sheet.component';

describe('AttendanceApproveSheetComponent', () => {
  let component: AttendanceApproveSheetComponent;
  let fixture: ComponentFixture<AttendanceApproveSheetComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AttendanceApproveSheetComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AttendanceApproveSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
