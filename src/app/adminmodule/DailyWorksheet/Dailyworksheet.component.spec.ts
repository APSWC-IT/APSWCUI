import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyworksheetComponent } from './Dailyworksheet.component';

describe('DailyworksheetComponent', () => {
    let component: DailyworksheetComponent;
    let fixture: ComponentFixture<DailyworksheetComponent>;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [DailyworksheetComponent]
        })
            .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(DailyworksheetComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
