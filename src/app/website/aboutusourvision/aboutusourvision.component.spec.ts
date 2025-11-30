import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { aboutusourvisionComponent } from './aboutusourvision.component';

describe('aboutusourvisionComponent', () => {
  let component: aboutusourvisionComponent;
  let fixture: ComponentFixture<aboutusourvisionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ aboutusourvisionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(aboutusourvisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
