import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { tokendeletionreportComponent } from './tokendeletionreport.component';

describe('tokendeletionreportComponent', () => {
    let component: tokendeletionreportComponent;
    let fixture: ComponentFixture<tokendeletionreportComponent>;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [tokendeletionreportComponent]
        })
            .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(tokendeletionreportComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
