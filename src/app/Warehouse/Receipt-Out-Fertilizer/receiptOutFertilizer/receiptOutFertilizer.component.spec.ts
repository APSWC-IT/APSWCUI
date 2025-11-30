import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { receiptOutFertilizerComponent } from './receiptOutFertilizer.component';

describe('receiptOutFertilizerComponent', () => {
  let component: receiptOutFertilizerComponent;
  let fixture: ComponentFixture<receiptOutFertilizerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ receiptOutFertilizerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(receiptOutFertilizerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
