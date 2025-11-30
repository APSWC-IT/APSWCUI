import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ExistingStockEntryStatementComponent } from './existing-stock-entry-statement.component';

describe('ExistingStockEntryStatementComponent', () => {
  let component: ExistingStockEntryStatementComponent;
  let fixture: ComponentFixture<ExistingStockEntryStatementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ExistingStockEntryStatementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExistingStockEntryStatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
