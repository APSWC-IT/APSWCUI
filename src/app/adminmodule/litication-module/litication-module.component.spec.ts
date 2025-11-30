import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LiticationModuleComponent } from './litication-module.component';

describe('LiticationModuleComponent', () => {
  let component: LiticationModuleComponent;
  let fixture: ComponentFixture<LiticationModuleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LiticationModuleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LiticationModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
