import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { iandereportComponent } from './iandereport.component';

describe('iandereportComponent', () => {
  let component: iandereportComponent;
  let fixture: ComponentFixture<iandereportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ iandereportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(iandereportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
