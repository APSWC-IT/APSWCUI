import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CashReceiptParticularsComponent } from './cash-receipt-particulars.component';

describe('CashReceiptParticularsComponent', () => {
  let component: CashReceiptParticularsComponent;
  let fixture: ComponentFixture<CashReceiptParticularsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CashReceiptParticularsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CashReceiptParticularsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
