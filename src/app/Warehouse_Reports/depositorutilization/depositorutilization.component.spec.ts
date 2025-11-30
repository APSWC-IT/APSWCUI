import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { depositorutilizationComponent } from './depositorutilization.component';

describe('depositorutilizationComponent', () => {
  let component: depositorutilizationComponent;
  let fixture: ComponentFixture<depositorutilizationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ depositorutilizationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(depositorutilizationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
