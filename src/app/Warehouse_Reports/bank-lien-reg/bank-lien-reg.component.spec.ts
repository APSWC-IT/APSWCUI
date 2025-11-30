import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BankLienRegComponent } from './bank-lien-reg.component';

describe('BankLienRegComponent', () => {
  let component: BankLienRegComponent;
  let fixture: ComponentFixture<BankLienRegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BankLienRegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BankLienRegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
