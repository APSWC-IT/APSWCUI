import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyBusinessReportComponent } from './monthly-business-report.component';

describe('MonthlyBusinessReportComponent', () => {
  let component: MonthlyBusinessReportComponent;
  let fixture: ComponentFixture<MonthlyBusinessReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MonthlyBusinessReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MonthlyBusinessReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
