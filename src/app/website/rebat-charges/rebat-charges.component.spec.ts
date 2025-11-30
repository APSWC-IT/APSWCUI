import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RebatChargesComponent } from './rebat-charges.component';

describe('RebatChargesComponent', () => {
  let component: RebatChargesComponent;
  let fixture: ComponentFixture<RebatChargesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RebatChargesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RebatChargesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
