import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HandtreportComponent } from './handtreport.component';

describe('HandtreportComponent', () => {
  let component: HandtreportComponent;
  let fixture: ComponentFixture<HandtreportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HandtreportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HandtreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
