import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { warehousewisestorageComponent } from './warehousewisestorage.component';

describe('warehousewisestorageComponent', () => {
  let component: warehousewisestorageComponent;
  let fixture: ComponentFixture<warehousewisestorageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ warehousewisestorageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(warehousewisestorageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
