import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { invoicesStatementComponent } from './invoicesStatement.component';

describe('invoicesStatementComponent', () => {
  let component: invoicesStatementComponent;
  let fixture: ComponentFixture<invoicesStatementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ invoicesStatementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(invoicesStatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
