import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FandAInvoiceComponent } from './fand-a-invoice.component';

describe('FandAInvoiceComponent', () => {
  let component: FandAInvoiceComponent;
  let fixture: ComponentFixture<FandAInvoiceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FandAInvoiceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FandAInvoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
