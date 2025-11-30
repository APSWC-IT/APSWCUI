import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HTTenderComponent } from './httender.component';

describe('HTTenderComponent', () => {
  let component: HTTenderComponent;
  let fixture: ComponentFixture<HTTenderComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HTTenderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HTTenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
