import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CclbalanceComponent } from './cclbalance.component';

describe('CclbalanceComponent', () => {
  let component: CclbalanceComponent;
  let fixture: ComponentFixture<CclbalanceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CclbalanceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CclbalanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
