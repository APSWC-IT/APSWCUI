import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProformaForLetOutsAgreementComponent } from './proforma-for-let-outs-agreement.component';

describe('ProformaForLetOutsAgreementComponent', () => {
  let component: ProformaForLetOutsAgreementComponent;
  let fixture: ComponentFixture<ProformaForLetOutsAgreementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProformaForLetOutsAgreementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProformaForLetOutsAgreementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
