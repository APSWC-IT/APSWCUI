import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { totalcapacityComponent } from './totalcapacity.component';

describe('statisticsComponent', () => {
  let component: totalcapacityComponent;
  let fixture: ComponentFixture<totalcapacityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ totalcapacityComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(totalcapacityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
