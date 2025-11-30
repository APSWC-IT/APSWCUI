import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { aboutuswhyComponent } from './aboutuswhy.component';

describe('aboutuswhyComponent', () => {
  let component: aboutuswhyComponent;
  let fixture: ComponentFixture<aboutuswhyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ aboutuswhyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(aboutuswhyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
