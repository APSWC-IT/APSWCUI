import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HGAgreementComponent } from './hgagreement.component';

describe('HGAgreementComponent', () => {
  let component: HGAgreementComponent;
  let fixture: ComponentFixture<HGAgreementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HGAgreementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HGAgreementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
