import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HRDashboardMoreinfoComponent } from './hrdashboard-moreinfo.component';

describe('HRDashboardMoreinfoComponent', () => {
  let component: HRDashboardMoreinfoComponent;
  let fixture: ComponentFixture<HRDashboardMoreinfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HRDashboardMoreinfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HRDashboardMoreinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
