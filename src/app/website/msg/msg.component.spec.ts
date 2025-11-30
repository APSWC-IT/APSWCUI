import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { msgComponent } from './msg.component';

describe('GosComponent', () => {
  let component: msgComponent;
  let fixture: ComponentFixture<msgComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ msgComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(msgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
