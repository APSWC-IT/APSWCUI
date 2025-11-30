import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalysisRegisterComponent } from './analysis-register.component';

describe('AnalysisRegisterComponent', () => {
  let component: AnalysisRegisterComponent;
  let fixture: ComponentFixture<AnalysisRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AnalysisRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AnalysisRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
