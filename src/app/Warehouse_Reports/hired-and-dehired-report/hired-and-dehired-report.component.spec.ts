import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HiredAndDehiredReportComponent } from './hired-and-dehired-report.component';

describe('HiredAndDehiredReportComponent', () => {
  let component: HiredAndDehiredReportComponent;
  let fixture: ComponentFixture<HiredAndDehiredReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HiredAndDehiredReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HiredAndDehiredReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
