import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InternalMomentComponent } from './internal-moment.component';

describe('InternalMomentComponent', () => {
  let component: InternalMomentComponent;
  let fixture: ComponentFixture<InternalMomentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InternalMomentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InternalMomentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
