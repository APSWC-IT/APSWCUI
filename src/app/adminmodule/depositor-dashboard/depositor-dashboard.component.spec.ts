import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DepositorDashboardComponent } from './depositor-dashboard.component';

describe('DepositorDashboardComponent', () => {
  let component: DepositorDashboardComponent;
  let fixture: ComponentFixture<DepositorDashboardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DepositorDashboardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DepositorDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
