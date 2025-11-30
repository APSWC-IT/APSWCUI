  import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceiptInFarmerPrivateComponent } from './ReceiptInFarmerPrivate.component';

describe('ReceiptInFarmerPrivateComponent', () => {
  let component: ReceiptInFarmerPrivateComponent;
  let fixture: ComponentFixture<ReceiptInFarmerPrivateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReceiptInFarmerPrivateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceiptInFarmerPrivateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
