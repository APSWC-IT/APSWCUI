import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { depwiseinsexpComponent } from './depwiseinsexp.component';

describe('depwiseinsexpComponent', () => {
  let component: depwiseinsexpComponent;
  let fixture: ComponentFixture<depwiseinsexpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ depwiseinsexpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(depwiseinsexpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
