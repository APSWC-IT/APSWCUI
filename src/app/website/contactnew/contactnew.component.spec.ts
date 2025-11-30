import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { contactnewComponent } from './contactnew.component';

describe('contactnewComponent', () => {
  let component: contactnewComponent;
  let fixture: ComponentFixture<contactnewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ contactnewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(contactnewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
