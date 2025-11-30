import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SRDashboardMoreinfoComponent } from './srdashboard-moreinfo.component';

describe('SRDashboardMoreinfoComponent', () => {
  let component: SRDashboardMoreinfoComponent;
  let fixture: ComponentFixture<SRDashboardMoreinfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SRDashboardMoreinfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SRDashboardMoreinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
