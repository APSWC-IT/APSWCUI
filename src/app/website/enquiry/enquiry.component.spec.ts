import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { enquiryComponent } from './enquiry.component';

describe('enquiryComponent', () => {
  let component: enquiryComponent;
  let fixture: ComponentFixture<enquiryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ enquiryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(enquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
