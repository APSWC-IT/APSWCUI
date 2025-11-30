import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HeadOfficeDashboardComponent } from './head-office-dashboard.component';

describe('HeadOfficeDashboardComponent', () => {
  let component: HeadOfficeDashboardComponent;
  let fixture: ComponentFixture<HeadOfficeDashboardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HeadOfficeDashboardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HeadOfficeDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
