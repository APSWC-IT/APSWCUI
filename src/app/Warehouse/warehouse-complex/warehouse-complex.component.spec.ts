import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseComplexComponent } from './warehouse-complex.component';

describe('WarehouseComplexComponent', () => {
  let component: WarehouseComplexComponent;
  let fixture: ComponentFixture<WarehouseComplexComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WarehouseComplexComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WarehouseComplexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
