import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { whpendingtokensComponent } from './whpendingtokens.component';

describe('whpendingtokensComponent', () => {
  let component: whpendingtokensComponent;
  let fixture: ComponentFixture<whpendingtokensComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ whpendingtokensComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(whpendingtokensComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
