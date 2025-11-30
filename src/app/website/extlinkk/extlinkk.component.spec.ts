import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { extlinkkComponent } from './extlinkk.component';

describe('extlinkkComponent', () => {
  let component: extlinkkComponent;
  let fixture: ComponentFixture<extlinkkComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ extlinkkComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(extlinkkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
