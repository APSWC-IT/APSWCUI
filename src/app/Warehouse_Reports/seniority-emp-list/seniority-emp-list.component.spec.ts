import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SeniorityEmpListComponent } from './seniority-emp-list.component';

describe('SeniorityEmpListComponent', () => {
  let component: SeniorityEmpListComponent;
  let fixture: ComponentFixture<SeniorityEmpListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SeniorityEmpListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeniorityEmpListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
