import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { websitepoliciesComponent } from './websitepolicies.component';

describe('websitepoliciesComponent', () => {
  let component: websitepoliciesComponent;
  let fixture: ComponentFixture<websitepoliciesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ websitepoliciesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(websitepoliciesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
