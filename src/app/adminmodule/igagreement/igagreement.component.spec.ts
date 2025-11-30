import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IGAgreementComponent } from './igagreement.component';

describe('IGAgreementComponent', () => {
  let component: IGAgreementComponent;
  let fixture: ComponentFixture<IGAgreementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IGAgreementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IGAgreementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
