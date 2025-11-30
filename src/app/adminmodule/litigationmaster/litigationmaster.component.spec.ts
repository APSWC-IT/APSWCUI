import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LitigationmasterComponent } from './litigationmaster.component';

describe('LitigationmasterComponent', () => {
  let component: LitigationmasterComponent;
  let fixture: ComponentFixture<LitigationmasterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LitigationmasterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LitigationmasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
