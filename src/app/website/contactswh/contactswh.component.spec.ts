import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { contactswhComponent } from './contactswh.component';

describe('contactswhComponent', () => {
  let component: contactswhComponent;
  let fixture: ComponentFixture<contactswhComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ contactswhComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(contactswhComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
