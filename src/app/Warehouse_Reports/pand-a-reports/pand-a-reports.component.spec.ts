import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PandAReportsComponent } from './pand-a-reports.component';

describe('PandAReportsComponent', () => {
  let component: PandAReportsComponent;
  let fixture: ComponentFixture<PandAReportsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PandAReportsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PandAReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
