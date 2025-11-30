import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetmanagementnewComponent } from './assetmanagementnew.component';

describe('AssetmanagementnewComponent', () => {
  let component: AssetmanagementnewComponent;
  let fixture: ComponentFixture<AssetmanagementnewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssetmanagementnewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssetmanagementnewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
