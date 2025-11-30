import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WagonMovementRequestComponent } from './wagon-movement-request.component';

describe('WagonMovementRequestComponent', () => {
  let component: WagonMovementRequestComponent;
  let fixture: ComponentFixture<WagonMovementRequestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WagonMovementRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WagonMovementRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
