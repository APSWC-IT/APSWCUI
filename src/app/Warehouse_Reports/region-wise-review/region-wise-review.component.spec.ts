import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RegionWiseReviewComponent } from './region-wise-review.component';

describe('RegionWiseReviewComponent', () => {
  let component: RegionWiseReviewComponent;
  let fixture: ComponentFixture<RegionWiseReviewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RegionWiseReviewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RegionWiseReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
