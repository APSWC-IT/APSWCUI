import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { contactsroComponent } from './contactsro.component';

describe('contactsroComponent', () => {
  let component: contactsroComponent;
  let fixture: ComponentFixture<contactsroComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ contactsroComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(contactsroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
