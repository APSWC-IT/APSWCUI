import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DepositorMoreinfoComponent } from './depositor-moreinfo.component';

describe('DepositorMoreinfoComponent', () => {
  let component: DepositorMoreinfoComponent;
  let fixture: ComponentFixture<DepositorMoreinfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DepositorMoreinfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DepositorMoreinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
