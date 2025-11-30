import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { todolistComponent } from './todolist.component';

describe('todolistComponent', () => {
    let component: todolistComponent;
    let fixture: ComponentFixture<todolistComponent>;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [todolistComponent]
        })
            .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(todolistComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
