import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { enquiryreportComponent } from './enquiryreport.component';

describe('enquiryreportComponent', () => {
  let component: enquiryreportComponent;
  let fixture: ComponentFixture<enquiryreportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ enquiryreportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(enquiryreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
