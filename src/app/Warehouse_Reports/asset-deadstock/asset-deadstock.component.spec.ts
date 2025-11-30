import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetDeadstockComponent } from './asset-deadstock.component';

describe('AssetDeadstockComponent', () => {
  let component: AssetDeadstockComponent;
  let fixture: ComponentFixture<AssetDeadstockComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssetDeadstockComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssetDeadstockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
