import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { JointSampleRegisterComponent } from './joint-sample-register.component';

describe('JointSampleRegisterComponent', () => {
  let component: JointSampleRegisterComponent;
  let fixture: ComponentFixture<JointSampleRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ JointSampleRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JointSampleRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
