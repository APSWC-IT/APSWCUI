import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StorageLossComponent } from './storage-loss.component';

describe('StorageLossComponent', () => {
  let component: StorageLossComponent;
  let fixture: ComponentFixture<StorageLossComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StorageLossComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StorageLossComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
