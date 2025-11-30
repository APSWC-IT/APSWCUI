import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StorageChargesRegisterComponent } from './storage-charges-register.component';

describe('StorageChargesRegisterComponent', () => {
  let component: StorageChargesRegisterComponent;
  let fixture: ComponentFixture<StorageChargesRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StorageChargesRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StorageChargesRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
