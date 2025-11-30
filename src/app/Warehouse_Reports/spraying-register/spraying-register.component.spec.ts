import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SprayingRegisterComponent } from './spraying-register.component';

describe('SprayingRegisterComponent', () => {
  let component: SprayingRegisterComponent;
  let fixture: ComponentFixture<SprayingRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SprayingRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SprayingRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
