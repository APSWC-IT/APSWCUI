import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { storagestatusComponent } from './storagestatus.component';

describe('storagestatusComponent', () => {
  let component: storagestatusComponent;
  let fixture: ComponentFixture<storagestatusComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ storagestatusComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(storagestatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
