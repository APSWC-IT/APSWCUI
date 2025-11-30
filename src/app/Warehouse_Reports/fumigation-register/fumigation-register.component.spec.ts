import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FumigationRegisterComponent } from './fumigation-register.component';

describe('FumigationRegisterComponent', () => {
  let component: FumigationRegisterComponent;
  let fixture: ComponentFixture<FumigationRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FumigationRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FumigationRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
