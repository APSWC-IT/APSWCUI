import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FAFundsFlowDtatementComponent } from './fafunds-flow-dtatement.component';

describe('FAFundsFlowDtatementComponent', () => {
  let component: FAFundsFlowDtatementComponent;
  let fixture: ComponentFixture<FAFundsFlowDtatementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FAFundsFlowDtatementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FAFundsFlowDtatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
