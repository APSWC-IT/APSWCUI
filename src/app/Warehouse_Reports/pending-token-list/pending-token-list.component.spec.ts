import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingTokenListComponent } from './pending-token-list.component';

describe('PendingTokenListComponent', () => {
  let component: PendingTokenListComponent;
  let fixture: ComponentFixture<PendingTokenListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingTokenListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingTokenListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
