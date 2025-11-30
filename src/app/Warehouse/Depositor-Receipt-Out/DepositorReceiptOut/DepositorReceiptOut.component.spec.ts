  import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DepositorReceiptOutComponent } from './DepositorReceiptOut.component';

describe('DepositorReceiptOutComponent', () => {
  let component: DepositorReceiptOutComponent;
  let fixture: ComponentFixture<DepositorReceiptOutComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DepositorReceiptOutComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DepositorReceiptOutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
