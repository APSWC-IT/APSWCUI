import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IGRentPaymentComponent } from './igrent-payment.component';

describe('IGRentPaymentComponent', () => {
  let component: IGRentPaymentComponent;
  let fixture: ComponentFixture<IGRentPaymentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IGRentPaymentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IGRentPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
