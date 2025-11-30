import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChemicalReceiveIssueComponent } from './chemical-receive-issue.component';

describe('ChemicalReceiveIssueComponent', () => {
  let component: ChemicalReceiveIssueComponent;
  let fixture: ComponentFixture<ChemicalReceiveIssueComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChemicalReceiveIssueComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChemicalReceiveIssueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
