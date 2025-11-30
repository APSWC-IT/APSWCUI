import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IssueCircularsComponent } from './issue-circulars.component';

describe('IssueCircularsComponent', () => {
  let component: IssueCircularsComponent;
  let fixture: ComponentFixture<IssueCircularsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IssueCircularsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IssueCircularsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
