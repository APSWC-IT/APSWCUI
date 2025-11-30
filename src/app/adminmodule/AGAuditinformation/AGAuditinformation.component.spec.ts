import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AGAuditinformationComponent } from './AGAuditinformation.component';

describe('AGAuditinformationComponent', () => {
    let component: AGAuditinformationComponent;
    let fixture: ComponentFixture<AGAuditinformationComponent>;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [AGAuditinformationComponent]
        })
            .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(AGAuditinformationComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
