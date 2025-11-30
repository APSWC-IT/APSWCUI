import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { extlinkComponent } from './extlink.component';

describe('extlinkComponent', () => {
  let component: extlinkComponent;
  let fixture: ComponentFixture<extlinkComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ extlinkComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(extlinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
