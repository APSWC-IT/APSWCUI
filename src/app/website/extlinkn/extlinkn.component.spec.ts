import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { extlinknComponent } from './extlinkn.component';

describe('extlinknComponent', () => {
  let component: extlinknComponent;
  let fixture: ComponentFixture<extlinknComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ extlinknComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(extlinknComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
