  import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceiptInWagonMovementNComponent } from './ReceiptInWagonMovementN.component';

describe('ReceiptInWagonMovementNComponent', () => {
  let component: ReceiptInWagonMovementNComponent;
  let fixture: ComponentFixture<ReceiptInWagonMovementNComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReceiptInWagonMovementNComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceiptInWagonMovementNComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
