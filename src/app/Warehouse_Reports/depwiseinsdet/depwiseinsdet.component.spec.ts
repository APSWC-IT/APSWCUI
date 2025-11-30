import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { depwiseinsdetComponent } from './depwiseinsdet.component';

describe('depwiseinsdetComponent', () => {
  let component: depwiseinsdetComponent;
  let fixture: ComponentFixture<depwiseinsdetComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ depwiseinsdetComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(depwiseinsdetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
