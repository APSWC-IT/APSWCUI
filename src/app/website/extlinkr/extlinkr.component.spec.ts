import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { extlinkrComponent } from './extlinkr.component';

describe('extlinkrComponent', () => {
  let component: extlinkrComponent;
  let fixture: ComponentFixture<extlinkrComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ extlinkrComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(extlinkrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
