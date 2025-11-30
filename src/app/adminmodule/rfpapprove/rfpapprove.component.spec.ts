import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RFPApproveComponent } from './rfpapprove.component';

describe('RFPApproveComponent', () => {
  let component: RFPApproveComponent;
  let fixture: ComponentFixture<RFPApproveComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RFPApproveComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RFPApproveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
