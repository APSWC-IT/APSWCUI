import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { aboutusourobjectiveComponent } from './aboutusourobjective.component';

describe('aboutusourobjectiveComponent', () => {
  let component: aboutusourobjectiveComponent;
  let fixture: ComponentFixture<aboutusourobjectiveComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ aboutusourobjectiveComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(aboutusourobjectiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
