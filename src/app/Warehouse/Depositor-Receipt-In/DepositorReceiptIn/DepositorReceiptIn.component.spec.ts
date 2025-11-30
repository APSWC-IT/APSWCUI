  import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DepositorReceiptInComponent } from './DepositorReceiptIn.component';

describe('DepositorReceiptInComponent', () => {
  let component: DepositorReceiptInComponent;
  let fixture: ComponentFixture<DepositorReceiptInComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DepositorReceiptInComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DepositorReceiptInComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
