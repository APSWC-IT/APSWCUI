import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { extlinkvComponent } from './extlinkv.component';

describe('extlinkvComponent', () => {
  let component: extlinkvComponent;
  let fixture: ComponentFixture<extlinkvComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ extlinkvComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(extlinkvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
