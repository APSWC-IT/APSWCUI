import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EngineeringgalleryComponent } from './engineeringgallery.component';

describe('EngineeringgalleryComponent', () => {
  let component: EngineeringgalleryComponent;
  let fixture: ComponentFixture<EngineeringgalleryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EngineeringgalleryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EngineeringgalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
