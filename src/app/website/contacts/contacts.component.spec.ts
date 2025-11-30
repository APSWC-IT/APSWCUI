import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { contactsComponent } from './contacts.component';

describe('GosComponent', () => {
  let component: contactsComponent;
  let fixture: ComponentFixture<contactsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ contactsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(contactsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
