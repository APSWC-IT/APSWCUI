import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualStockPositionComponent } from './actual-stock-position.component';

describe('ActualStockPositionComponent', () => {
  let component: ActualStockPositionComponent;
  let fixture: ComponentFixture<ActualStockPositionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ActualStockPositionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ActualStockPositionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
