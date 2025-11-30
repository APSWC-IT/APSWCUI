import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoicesApprovalComponent } from './invoicesApproval.component';

describe('InvoicesApprovalComponent', () => {
  let component: InvoicesApprovalComponent;
  let fixture: ComponentFixture<InvoicesApprovalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InvoicesApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InvoicesApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
