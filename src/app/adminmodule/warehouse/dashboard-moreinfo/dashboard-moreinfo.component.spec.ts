import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardMoreinfoComponent } from './dashboard-moreinfo.component';

describe('DashboardMoreinfoComponent', () => {
  let component: DashboardMoreinfoComponent;
  let fixture: ComponentFixture<DashboardMoreinfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DashboardMoreinfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardMoreinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
