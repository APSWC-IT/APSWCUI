import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { vacantspaceComponent } from './vacantspace.component';

describe('vacantspaceComponent', () => {
  let component: vacantspaceComponent;
  let fixture: ComponentFixture<vacantspaceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ vacantspaceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(vacantspaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
