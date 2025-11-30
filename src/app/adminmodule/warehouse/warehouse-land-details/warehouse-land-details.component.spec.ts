import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseLandDetailsComponent } from './warehouse-land-details.component';

describe('WarehouseLandDetailsComponent', () => {
  let component: WarehouseLandDetailsComponent;
  let fixture: ComponentFixture<WarehouseLandDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WarehouseLandDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WarehouseLandDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
