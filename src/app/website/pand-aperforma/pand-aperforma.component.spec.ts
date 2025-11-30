import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PandAPerformaComponent } from './pand-aperforma.component';

describe('PandAPerformaComponent', () => {
  let component: PandAPerformaComponent;
  let fixture: ComponentFixture<PandAPerformaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PandAPerformaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PandAPerformaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
