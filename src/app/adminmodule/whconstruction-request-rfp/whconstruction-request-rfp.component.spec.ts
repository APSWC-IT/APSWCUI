import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WHConstructionRequestRFPComponent } from './whconstruction-request-rfp.component';

describe('WHConstructionRequestRFPComponent', () => {
  let component: WHConstructionRequestRFPComponent;
  let fixture: ComponentFixture<WHConstructionRequestRFPComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WHConstructionRequestRFPComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WHConstructionRequestRFPComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
