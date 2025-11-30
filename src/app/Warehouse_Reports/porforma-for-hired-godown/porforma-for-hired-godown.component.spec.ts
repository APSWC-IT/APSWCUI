import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PorformaForHiredGodownComponent } from './porforma-for-hired-godown.component';

describe('PorformaForHiredGodownComponent', () => {
  let component: PorformaForHiredGodownComponent;
  let fixture: ComponentFixture<PorformaForHiredGodownComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PorformaForHiredGodownComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PorformaForHiredGodownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
