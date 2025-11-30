import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GainAndLossRegisterComponent } from './gain-and-loss-register.component';

describe('GainAndLossRegisterComponent', () => {
  let component: GainAndLossRegisterComponent;
  let fixture: ComponentFixture<GainAndLossRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GainAndLossRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GainAndLossRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
