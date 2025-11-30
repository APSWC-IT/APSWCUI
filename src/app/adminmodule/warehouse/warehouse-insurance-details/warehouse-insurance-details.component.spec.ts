import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseInsuranceDetailsComponent } from './warehouse-insurance-details.component';

describe('WarehouseInsuranceDetailsComponent', () => {
  let component: WarehouseInsuranceDetailsComponent;
  let fixture: ComponentFixture<WarehouseInsuranceDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WarehouseInsuranceDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WarehouseInsuranceDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
