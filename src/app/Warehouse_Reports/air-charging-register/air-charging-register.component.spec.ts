import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AirChargingRegisterComponent } from './air-charging-register.component';

describe('AirChargingRegisterComponent', () => {
  let component: AirChargingRegisterComponent;
  let fixture: ComponentFixture<AirChargingRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AirChargingRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AirChargingRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
