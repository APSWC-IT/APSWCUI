import { async, ComponentFixture, TestBed } from '@angular/core/testing';

//import { TokenIssueUpdateComponent } from './Token-Issue-Update.component';
import { TokenIssueUpdateComponent } from './token-update.component';

describe('TokenIssueUpdateComponent', () => {
    let component: TokenIssueUpdateComponent;
    let fixture: ComponentFixture<TokenIssueUpdateComponent>;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [TokenIssueUpdateComponent]
        })
            .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(TokenIssueUpdateComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
