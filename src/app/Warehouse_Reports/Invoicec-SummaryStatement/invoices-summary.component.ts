import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import * as XLS from 'xlsx';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';


@Component({
    selector: 'app-invoices-summary',
    templateUrl: './invoices-summary.component.html',
    styleUrls: ['./invoices-summary.component.css']
})
export class InvoicesSummaryComponent implements OnInit {
    logUserrole: string = sessionStorage.getItem("logUserrole");
    logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
    isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
    logUserName: string = sessionStorage.getItem("logUserCode");
    isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
    workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
    logUserworkLocationName = sessionStorage.getItem("logUserworkLocationName");
    IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
    IsPerView: string = sessionStorage.getItem("IsPerView");
    logUserSectionID: string = sessionStorage.getItem("logUserSectionID");
    showloader: boolean = false;
    istable: boolean = false;
    isdiv: boolean = false;
    StockDetails: any[];
    WHTypelist: any[];
    whlist: any[];
    NgbDateStruct: any;
    constructor(private service: CommonServices,
        private router: Router,
        private formBuilder: FormBuilder,
        private ElementRef: ElementRef,
        private datef: CustomDateParserFormatter,) {
        this.defaultColDef = {
            unSortIcon: true,
            editable: false,
            sortable: true,
            //flex: 1,
            minWidth: 60,
            filter: true,
            wrapText: true,
            autoHeight: true,
            floatingFilter: true,
            resizable: true,
            suppressMenu: true,
            floatingFilterComponentParams: {
                suppressFilterButton: true,
                color: 'green',
            },
        };
        this.components = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };
    }
    ngOnInit(): void {
        this.WhType();
        this.InvoiceForm = this.formBuilder.group({
            region: [null],
            WHtype: [null],
            FromDate: [null],
            ToDate: [null]
        });
        if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
            this.isdiv = true;
            this.istable = false;
            //this.LoadDetails('WAREHOUSE');
        }
        else {
            this.istable = true;
            this.isdiv = false;
        }
    }
    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: "Date", width: 150, field: '' },
        { headerName: 'Region', width: 150, field: '' },
        { headerName: 'Invoice Code', width: 150, field: '' },
        { headerName: 'Tax Invoice No', width: 150, field: '' },
        { headerName: 'Period of Invoice', width: 150, field: '' },
        { headerName: 'HSN Code', width: 150, field: '' },
        { headerName: 'Name of the Party', width: 150, field: '' },
        { headerName: 'Invoice Type', width: 300, field: '' },
        { headerName: 'GST-IN', width: 300, field: '' },
        { headerName: 'City', width: 300, field: '' },
        { headerName: 'Pincode', width: 200, field: '' },
        { headerName: 'Total Tax Valu Rs.', width: 200, field: '' },
        { headerName: 'CGST Rs.', width: 200, field: '' },
        { headerName: 'SGST Rs.', width: 200, field: '' },
        { headerName: 'IGST Rs.', width: 300, field: '' },
        { headerName: 'Total Tax Valu Rs.', width: 200, field: '' },
        { headerName: 'Amount payable to Contractor (as clamed in the bill given by contractor)', width: 200, field: '' },
        { headerName: 'Supervisory Charges', width: 200, field: '' },
        { headerName: 'GST Rate', width: 300, field: '' },
        { headerName: 'Remarks', width: 300, field: '' },
        { headerName: 'WH-CODE', width: 300, field: '' },
        { headerName: 'Name of the Warehouse', width: 300, field: '' },
    ];
    frameworkComponents: any;
    public defaultColDef;
    public components;
    gridApi: any;
    gridColumnApi: any;
    InvoiceForm: FormGroup;
    isdivD: boolean = false;
    isSubmit: boolean = false;


    get Invoicesummary() { return this.InvoiceForm.controls; }
    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.DetailsArr);
    }
    DetailsArr:any[];
    LoadDetails(val) {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        //this.Invoicesummary.region.value;
        //this.Invoicesummary.WHtype.value;
        //this.Invoicesummary.FromDate.value;
        //this.Invoicesummary.ToDate.value;
        req.DIRECTION_ID = '';
        req.TYPEID = '';
        req.INPUT_01 = '';
        this.workLocationCode;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.DetailsArr = data.Details;
            }
        },
            error => console.log(error));
    }
    WhType() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = "WHTYPE";
        //req.INPUT_08 = this.Invoicesummary.WHtype.value;
        this.service.postData(req, "GetWHDetails").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.WHTypelist = data.Details;
            }
        },
            error => console.log(error));
    }
}