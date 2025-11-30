import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { YearlyInspectionScheduleComponent } from './yearly-inspection-schedule.component';

describe('YearlyInspectionScheduleComponent', () => {
  let component: YearlyInspectionScheduleComponent;
  let fixture: ComponentFixture<YearlyInspectionScheduleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ YearlyInspectionScheduleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(YearlyInspectionScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
