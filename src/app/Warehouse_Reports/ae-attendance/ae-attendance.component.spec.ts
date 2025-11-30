import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AEAttendanceComponent } from './ae-attendance.component';

describe('AEAttendanceComponent', () => {
  let component: AEAttendanceComponent;
  let fixture: ComponentFixture<AEAttendanceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AEAttendanceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AEAttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
