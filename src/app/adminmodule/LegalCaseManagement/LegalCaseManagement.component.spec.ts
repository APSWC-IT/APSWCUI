import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LegalCaseManagementComponent } from './LegalCaseManagement.component';

describe('LegalCaseManagementComponent', () => {
  let component: LegalCaseManagementComponent;
  let fixture: ComponentFixture<LegalCaseManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LegalCaseManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LegalCaseManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
