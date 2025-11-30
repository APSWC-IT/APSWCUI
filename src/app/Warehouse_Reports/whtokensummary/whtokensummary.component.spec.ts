import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { whtokensummaryComponent } from './whtokensummary.component';

describe('whtokensummaryComponent', () => {
  let component: whtokensummaryComponent;
  let fixture: ComponentFixture<whtokensummaryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ whtokensummaryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(whtokensummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
