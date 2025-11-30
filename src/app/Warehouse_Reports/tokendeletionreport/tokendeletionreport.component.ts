import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
@Component({
    selector: 'app-tokendeletionreport',
    templateUrl: './tokendeletionreport.component.html',
    styleUrls: ['./tokendeletionreport.component.css']
})
export class tokendeletionreportComponent implements OnInit {
    logUserrole: string = sessionStorage.getItem("logUserrole");
    logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
    isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
    logUserName: string = sessionStorage.getItem("logUserCode");
    isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
    workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
    IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
    IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
    IsPerView: string = sessionStorage.getItem("IsPerView");
    gridApi: any;
    gridColumnApi: any;
    frameworkComponents: any;
    public components;
    public defaultColDef;
    public icons;
    StockDetails: any[];
    commoditylist: any[];
    showloader: boolean = false;
    AttendanceForm: FormGroup;
    AttendanceList: any = [];
    istable: boolean = false;
    NgbDateStruct: any;
    WHTypelist: any[];
    whlist: any[];
    farmerlist: any[];
    isdiv: boolean = false;
    isSubmit: boolean = false;
    pdfbtn: boolean = false;
    @ViewChild('agGrid') agGrid: AgGridAngular;
    columnDefs = [
        { headerName: 'S No', unSortIcon: false, width: 30, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'Region Name', width: 150, field: 'regioN_NAME' },
        { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME' },
        { headerName: 'Token Type', width: 150, field: 'tokeN_TYPE' },
        { headerName: 'Depositor Name', width: 150, field: 'name' },
        { headerName: 'Commodity Name', width: 180, field: 'commoditY_NAME' },
        { headerName: 'Variety Name', width: 150, field: 'varietY_NAME' },
        { headerName: 'Grade Name', width: 180, field: 'gradE_NAME' },
        { headerName: 'Crop Year', width: 120, field: 'croP_YEAR' },
        { headerName: 'Godown Name', width: 150, field: 'godowN_NAME' },
        { headerName: 'Compartment Name', width: 150, field: 'compartmenT_NAME' },
        { headerName: 'Stack Number', width: 120, field: 'stacK_NAME' },
        { headerName: 'Token Id', width: 120, field: 'tokeN_ID' },
        { headerName: 'No of Bags', width: 120, field: 'nO_OF_BAGS' },
        { headerName: 'Weight', width: 100, field: 'weight' },
        { headerName: 'Generated Date', width: 150, field: 'selecteD_DATE' },
        { headerName: 'Deleted Date', width: 150, field: 'deleteD_DATE' }
    ];
    // columnDefs = [
    //     { headerName: 'Sr No', unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    //     { headerName: 'Region Name', width: 80, field: 'regioN_NAME' },
    //     { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    //     { headerName: 'Token Type', width: 200, field: 'tokeN_TYPE' },
    //     { headerName: 'Depositor Name', width: 100, field: 'name' },
    //     { headerName: 'Commodity Name', width: 100, field: 'commoditY_NAME' },
    //     { headerName: 'Variety Name', width: 100, field: 'varietY_NAME' },
    //     { headerName: 'Grade Name', width: 300, field: 'gradE_NAME' },
    //     { headerName: 'Crop Year', width: 300, field: 'croP_YEAR' },
    //     { headerName: 'Godown Name', width: 100, field: 'godowN_NAME' },
    //     { headerName: 'Compartment Name', width: 100, field: 'compartmenT_NAME' },
    //     { headerName: 'Stack Name', width: 165, field: 'stacK_NAME' },
    //     { headerName: 'Token Id', width: 100, field: 'tokeN_ID' },
    //     { headerName: 'No Of Bags', width: 150, field: 'nO_OF_BAGS' },
    //     { headerName: 'Weight', width: 150, field: 'weight' },
    //     { headerName: 'Generated Date', width: 200, field: 'selecteD_DATE' },
    //     { headerName: 'Deleted Date', width: 200, field: 'deleteD_DATE' }
    // ];
    GridFillRowData: any[];
    constructor(private service: CommonServices,
        private router: Router,
        private formBuilder: FormBuilder,
        private EncrDecr: EncrDecrServiceService,
        private datef: CustomDateParserFormatter) {
        if (!this.logUserrole || this.isPasswordChanged == "0") {
            this.router.navigate(['/Login']);
            return;
        }
        this.components = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };
        this.icons = {
            filter: ' '
        }
        this.defaultColDef = {
            unSortIcon: true,
            editable: false,
            sortable: true,
            minWidth: 60,
            wrapText: true,
            autoHeight: true,
            filter: true,
            floatingFilter: true,
            resizable: true,
            suppressMenu: true,
            floatingFilterComponentParams: {
                suppressFilterButton: true,
                color: 'green',
            },
        };
    }
    ngOnInit(): void {
        let now: Date = new Date();
        this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
        this.AttendanceForm = this.formBuilder.group({
            FromDate: [null, Validators.required],
            ToDate: [null, Validators.required],
        });
    }
    get att() { return this.AttendanceForm.controls; }
    GetDetails() {
        this.isSubmit = true;
        if (!this.att.FromDate.value) {
            Swal.fire("warning", "Please Select From Date", "warning");
            return false;
        }
        if (!this.att.ToDate.value) {
            Swal.fire("warning", "Please Select To Date", "warning");
            return false;
        }
        this.LoadDetails();
    }
    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.AttendanceList);
    }
    LoadDetails() {
        this.AttendanceList = [];
        const req = new InputRequest();
        req.DIRECTION_ID = "61";
        req.TYPEID = "DELETION_REPORT";
        req.INPUT_01 = this.datef.format(this.att.FromDate.value);
        req.INPUT_02 = this.datef.format(this.att.ToDate.value);
        this.showloader = true;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.pdfbtn = true;
                this.AttendanceList = data.Details;
                this.gridApi.setRowData(this.AttendanceList);
            }
            else {
                this.pdfbtn = false;
                this.gridApi.setRowData([]);
            }
        },
            error => console.log(error));
    }
    ExportToExcel() {
        this.gridApi.exportDataAsCsv();
    }
}
