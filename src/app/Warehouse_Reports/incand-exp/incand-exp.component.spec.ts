import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { INCandExpComponent } from './incand-exp.component';

describe('INCandExpComponent', () => {
  let component: INCandExpComponent;
  let fixture: ComponentFixture<INCandExpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ INCandExpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(INCandExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
