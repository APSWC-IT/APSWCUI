import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { receiptInFertilizerComponent } from './receiptInFertilizer.component';

describe('receiptInFertilizerComponent', () => {
  let component: receiptInFertilizerComponent;
  let fixture: ComponentFixture<receiptInFertilizerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ receiptInFertilizerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(receiptInFertilizerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
