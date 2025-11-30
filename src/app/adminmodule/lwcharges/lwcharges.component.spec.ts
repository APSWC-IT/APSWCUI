import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LWChargesComponent } from './lwcharges.component';

describe('LWChargesComponent', () => {
  let component: LWChargesComponent;
  let fixture: ComponentFixture<LWChargesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LWChargesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LWChargesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
