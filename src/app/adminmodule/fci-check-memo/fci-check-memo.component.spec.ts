import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FCICheckMemoComponent } from './fci-check-memo.component';

describe('FCICheckMemoComponent', () => {
  let component: FCICheckMemoComponent;
  let fixture: ComponentFixture<FCICheckMemoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FCICheckMemoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FCICheckMemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
