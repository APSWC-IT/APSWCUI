import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteButtnrenderComponent } from './delete-buttnrender.component';

describe('DeleteButtnrenderComponent', () => {
  let component: DeleteButtnrenderComponent;
  let fixture: ComponentFixture<DeleteButtnrenderComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DeleteButtnrenderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleteButtnrenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
