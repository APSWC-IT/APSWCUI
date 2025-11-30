import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectionRegisterComponent } from './rejection-register.component';

describe('RejectionRegisterComponent', () => {
  let component: RejectionRegisterComponent;
  let fixture: ComponentFixture<RejectionRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectionRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectionRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
