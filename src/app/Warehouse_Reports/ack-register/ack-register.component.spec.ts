import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AckRegisterComponent } from './ack-register.component';

describe('AckRegisterComponent', () => {
  let component: AckRegisterComponent;
  let fixture: ComponentFixture<AckRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AckRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AckRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
