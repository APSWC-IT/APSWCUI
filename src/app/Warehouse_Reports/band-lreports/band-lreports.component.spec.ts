import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BandLReportsComponent } from './band-lreports.component';

describe('BandLReportsComponent', () => {
  let component: BandLReportsComponent;
  let fixture: ComponentFixture<BandLReportsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BandLReportsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BandLReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
