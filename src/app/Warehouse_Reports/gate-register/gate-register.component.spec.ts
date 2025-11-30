import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GateRegisterComponent } from './gate-register.component';

describe('GateRegisterComponent', () => {
  let component: GateRegisterComponent;
  let fixture: ComponentFixture<GateRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GateRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GateRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
