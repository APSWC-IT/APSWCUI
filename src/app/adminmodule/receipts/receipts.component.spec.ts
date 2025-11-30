import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RECEIPTSComponent } from './receipts.component';

describe('RECEIPTSComponent', () => {
  let component: RECEIPTSComponent;
  let fixture: ComponentFixture<RECEIPTSComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RECEIPTSComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RECEIPTSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
