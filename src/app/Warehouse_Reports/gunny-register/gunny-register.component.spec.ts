import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GunnyRegisterComponent } from './gunny-register.component';

describe('GunnyRegisterComponent', () => {
  let component: GunnyRegisterComponent;
  let fixture: ComponentFixture<GunnyRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GunnyRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GunnyRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
