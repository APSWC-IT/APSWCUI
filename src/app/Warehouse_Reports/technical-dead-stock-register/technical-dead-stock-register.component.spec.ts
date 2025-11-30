import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalDeadStockRegisterComponent } from './technical-dead-stock-register.component';

describe('TechnicalDeadStockRegisterComponent', () => {
  let component: TechnicalDeadStockRegisterComponent;
  let fixture: ComponentFixture<TechnicalDeadStockRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TechnicalDeadStockRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TechnicalDeadStockRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
