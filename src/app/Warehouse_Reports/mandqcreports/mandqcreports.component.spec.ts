import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MANDQCReportsComponent } from './mandqcreports.component';

describe('MANDQCReportsComponent', () => {
  let component: MANDQCReportsComponent;
  let fixture: ComponentFixture<MANDQCReportsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MANDQCReportsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MANDQCReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
