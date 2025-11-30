import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PANDAPFORMSComponent } from './pandapforms.component';

describe('PANDAPFORMSComponent', () => {
  let component: PANDAPFORMSComponent;
  let fixture: ComponentFixture<PANDAPFORMSComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PANDAPFORMSComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PANDAPFORMSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
