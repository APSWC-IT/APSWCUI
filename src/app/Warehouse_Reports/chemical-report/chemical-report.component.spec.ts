import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChemicalReportComponent } from './chemical-report.component';

describe('ChemicalReportComponent', () => {
  let component: ChemicalReportComponent;
  let fixture: ComponentFixture<ChemicalReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChemicalReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChemicalReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
