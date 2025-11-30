import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseConstructionPaymentComponent } from './warehouse-construction-payment.component';

describe('WarehouseConstructionPaymentComponent', () => {
  let component: WarehouseConstructionPaymentComponent;
  let fixture: ComponentFixture<WarehouseConstructionPaymentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WarehouseConstructionPaymentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WarehouseConstructionPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
