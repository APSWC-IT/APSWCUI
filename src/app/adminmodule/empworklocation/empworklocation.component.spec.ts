import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { empworklocationComponent } from './empworklocation.component';

describe('empworklocationComponent', () => {
  let component: empworklocationComponent;
  let fixture: ComponentFixture<empworklocationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ empworklocationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(empworklocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
