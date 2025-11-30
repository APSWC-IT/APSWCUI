import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SPEDComponent } from './sped.component';

describe('SPEDComponent', () => {
  let component: SPEDComponent;
  let fixture: ComponentFixture<SPEDComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SPEDComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SPEDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
