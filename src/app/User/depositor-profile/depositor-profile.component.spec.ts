import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DepositorProfileComponent } from './depositor-profile.component';

describe('DepositorProfileComponent', () => {
  let component: DepositorProfileComponent;
  let fixture: ComponentFixture<DepositorProfileComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DepositorProfileComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DepositorProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
