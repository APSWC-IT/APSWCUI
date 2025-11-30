import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PriorityRegisterComponent } from './priority-register.component';

describe('PriorityRegisterComponent', () => {
  let component: PriorityRegisterComponent;
  let fixture: ComponentFixture<PriorityRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PriorityRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PriorityRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
